import nodemailer from 'nodemailer';
import connectDB from '@/lib/mongodb';
import Lead, { LeadPriority, LeadType } from '@/models/Lead';
import VisitorSession from '@/models/VisitorSession';
import {
  checkRateLimit,
  extractClientContext,
  inferServiceInterest,
  normalizeMobile,
} from '@/lib/trackingServer';
import {
  formatAdminEmailHtml,
  formatAdminEmailText,
  getDynamicEmailSubject,
  getDynamicSenderName,
} from '@/lib/emailHelper';

interface ProcessLeadOptions {
  leadType: LeadType;
  sendAdminEmail?: boolean;
  sendUserEmail?: boolean;
  adminEmailTo?: string;
  userEmailSubject?: string;
  userEmailText?: string;
  userEmailHtml?: string;
}

function getDefaultPriority(leadType: LeadType): LeadPriority {
  if (leadType === 'brochure') return 'high';
  if (leadType === 'newsletter') return 'low';
  return 'medium';
}

function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS || process.env.SMTP_PASSWORD,
    },
  });
}

export async function processLeadSubmission(
  req: Request,
  rawData: Record<string, any>,
  options: ProcessLeadOptions
) {
  // 1. Honeypot spam check
  if (rawData._hp || rawData.website_url) {
    return { success: true, ignored: true, leadId: null };
  }

  const clientCtx = extractClientContext(req);

  // 2. Rate limiting (10 submissions per 10 minutes per IP hash)
  const allowed = checkRateLimit(
    `lead:${clientCtx.geo.ipHash || 'anon'}`,
    10,
    10 * 60 * 1000
  );
  if (!allowed) {
    const err = new Error('Too many requests. Please try again in a few minutes.');
    (err as any).status = 429;
    throw err;
  }

  await connectDB();

  const tracking = rawData.tracking || {};
  const email = (rawData.email || '').trim().toLowerCase();
  const mobile = (rawData.mobile || '').trim();
  const mobileNormalized = normalizeMobile(mobile);
  const visitorId = (tracking.visitorId || rawData.visitorId || '').trim();
  const sessionId = (tracking.sessionId || rawData.sessionId || '').trim();
  const pagePath = (rawData.pagePath || tracking.pagePath || '').trim();
  const formSource = (rawData.formSource || rawData.pageSource || '').trim();
  const serviceInterest = inferServiceInterest(
    pagePath,
    formSource,
    rawData.serviceInterest || rawData.selectedIndustry
  );

  // 3. Repeat-lead detection
  const orConditions: any[] = [];
  if (email) orConditions.push({ email });
  if (mobileNormalized && mobileNormalized.length >= 8) {
    orConditions.push({ mobileNormalized });
  }
  if (visitorId) orConditions.push({ visitorId });

  const previousLeadCount =
    orConditions.length > 0
      ? await Lead.countDocuments({ $or: orConditions })
      : 0;

  // 4. Create Lead document
  const leadDoc = await Lead.create({
    leadType: options.leadType,
    status: 'New',
    priority: getDefaultPriority(options.leadType),
    name: (rawData.name || '').trim(),
    email,
    mobile,
    mobileNormalized,
    company: (rawData.company || '').trim(),
    designation: (rawData.designation || '').trim(),
    requirements: (rawData.requirements || rawData.message || '').trim(),
    role: (rawData.role || '').trim(),
    linkedin: (rawData.linkedin || '').trim(),
    coverLetter: (rawData.coverLetter || '').trim(),
    brochureName: (rawData.brochureName || '').trim(),
    formSource,
    serviceInterest,

    visitorId,
    sessionId,
    pageUrl: (rawData.pageUrl || '').trim(),
    pagePath,
    pageTitle: (rawData.pageTitle || '').trim(),
    referrer: (rawData.referrer || tracking.referrer || '').trim(),
    landingPage: (tracking.landingPage || '').trim(),

    utm: {
      source: tracking.utm?.source || '',
      medium: tracking.utm?.medium || '',
      campaign: tracking.utm?.campaign || '',
      term: tracking.utm?.term || '',
      content: tracking.utm?.content || '',
      gclid: tracking.utm?.gclid || '',
      fbclid: tracking.utm?.fbclid || '',
    },

    device: {
      type: clientCtx.device.type,
      browser: clientCtx.device.browser,
      os: clientCtx.device.os,
      screenWidth: tracking.device?.screenWidth,
      screenHeight: tracking.device?.screenHeight,
      language: tracking.device?.language || '',
      timezone: tracking.device?.timezone || '',
    },

    geo: clientCtx.geo,

    engagementSnapshot: {
      pagesVisitedCount: tracking.engagementSnapshot?.pagesVisitedCount || 0,
      totalTimeOnSiteSec: tracking.engagementSnapshot?.totalTimeOnSiteSec || 0,
      currentPageTimeSec: tracking.engagementSnapshot?.currentPageTimeSec || 0,
      maxScrollDepthPct: tracking.engagementSnapshot?.maxScrollDepthPct || 0,
      pageJourney: Array.isArray(tracking.engagementSnapshot?.pageJourney)
        ? tracking.engagementSnapshot.pageJourney.slice(-30)
        : [],
    },

    isRepeatLead: previousLeadCount > 0,
    previousLeadCount,
    statusHistory: [{ status: 'New', changedAt: new Date(), note: 'Lead submitted' }],
  });

  // 5. Link lead to VisitorSession if sessionId exists
  if (sessionId) {
    VisitorSession.updateOne(
      { sessionId },
      { $addToSet: { convertedLeadIds: leadDoc._id } }
    ).catch((e) => console.error('VisitorSession link error:', e));
  }

  // 6. Send emails if configured
  if (options.sendAdminEmail || options.sendUserEmail) {
    try {
      const transporter = createTransporter();
      const emailPayload = {
        ...rawData,
        formType: options.leadType,
        utm: leadDoc.utm,
        device: leadDoc.device,
        geo: leadDoc.geo,
        formSource,
        isRepeatLead: leadDoc.isRepeatLead,
        pagesVisitedCount: leadDoc.engagementSnapshot?.pagesVisitedCount,
      };
      const senderName = getDynamicSenderName(emailPayload);
      const rawFrom = process.env.SMTP_FROM || process.env.SMTP_USER;
      const fromHeader =
        rawFrom && !rawFrom.includes('<')
          ? `"${senderName}" <${rawFrom}>`
          : rawFrom;

      if (options.sendAdminEmail) {
        const adminTo =
          options.adminEmailTo ||
          process.env.CONTACT_RECEIVER ||
          process.env.SMTP_USER;
        if (adminTo) {
          await transporter.sendMail({
            from: fromHeader,
            to: adminTo,
            subject: getDynamicEmailSubject(emailPayload),
            text: formatAdminEmailText(emailPayload),
            html: formatAdminEmailHtml(emailPayload),
          });
        }
      }

      if (options.sendUserEmail && email && options.userEmailSubject) {
        await transporter.sendMail({
          from: fromHeader,
          to: email,
          subject: options.userEmailSubject,
          text: options.userEmailText || '',
          html: options.userEmailHtml || '',
        });
      }

      await Lead.updateOne({ _id: leadDoc._id }, { emailSent: true });
    } catch (emailErr: any) {
      console.error('Lead email delivery error:', emailErr);
      await Lead.updateOne(
        { _id: leadDoc._id },
        {
          emailSent: false,
          emailError: emailErr?.message || 'Email delivery failed',
        }
      );
    }
  }

  return {
    success: true,
    leadId: leadDoc._id.toString(),
    isRepeatLead: leadDoc.isRepeatLead,
  };
}
