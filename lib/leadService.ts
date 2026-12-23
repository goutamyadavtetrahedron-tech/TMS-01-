import nodemailer from 'nodemailer';
import connectDB from '@/lib/mongodb';
import Lead, { LeadPriority, LeadType } from '@/models/Lead';
import VisitorSession from '@/models/VisitorSession';
import {
  checkRateLimit,
  extractClientContext,
  inferServiceInterest,
  lookupIpIntelligence,
  normalizeMobile,
} from '@/lib/trackingServer';
import {
  formatAdminEmailHtml,
  formatAdminEmailText,
  getDynamicEmailSubject,
  getDynamicSenderName,
  sanitizeHeader,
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

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function safeStr(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function clampNum(val: unknown, min: number, max: number): number {
  const n = Number(val);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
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
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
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
  if (rawData?._hp || rawData?.website_url) {
    return { success: true, ignored: true, leadId: null };
  }

  // 2. Validate email format
  const email = safeStr(rawData?.email, 254).toLowerCase();
  if (!email || !EMAIL_REGEX.test(email)) {
    const err = new Error('Please provide a valid email address.');
    (err as any).status = 400;
    throw err;
  }

  const clientCtx = extractClientContext(req);

  // 3. Rate limiting (10 submissions per 10 minutes per IP hash)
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

  const tracking =
    rawData?.tracking && typeof rawData.tracking === 'object'
      ? rawData.tracking
      : {};
  const mobile = safeStr(rawData?.mobile, 30);
  const mobileNormalized = normalizeMobile(mobile);
  const visitorId = safeStr(tracking.visitorId || rawData?.visitorId, 100);
  const sessionId = safeStr(tracking.sessionId || rawData?.sessionId, 100);
  const pagePath = safeStr(rawData?.pagePath || tracking.pagePath, 500);
  const formSource = safeStr(rawData?.formSource || rawData?.pageSource, 160);
  const serviceInterest = inferServiceInterest(
    pagePath,
    formSource,
    safeStr(rawData?.serviceInterest || rawData?.selectedIndustry, 120)
  );

  // 4. Repeat-lead detection (exclude same-session newsletter so modal upgrade isn't flagged repeat)
  const orConditions: any[] = [];
  if (email) orConditions.push({ email });
  if (mobileNormalized && mobileNormalized.length >= 8) {
    orConditions.push({ mobileNormalized });
  }
  if (visitorId) orConditions.push({ visitorId });

  let repeatQuery: Record<string, any> =
    orConditions.length > 0 ? { $or: orConditions } : {};
  if (options.leadType === 'contact' && sessionId) {
    repeatQuery = {
      $and: [
        repeatQuery,
        {
          $nor: [{ sessionId, leadType: 'newsletter' }],
        },
      ],
    };
  }

  const previousLeadCount =
    orConditions.length > 0 ? await Lead.countDocuments(repeatQuery) : 0;

  // Sanitize engagement snapshot & page journey
  const rawJourney = Array.isArray(tracking.engagementSnapshot?.pageJourney)
    ? tracking.engagementSnapshot.pageJourney.slice(-20)
    : [];
  const pageJourney = rawJourney
    .filter((p: any) => p && typeof p.path === 'string')
    .map((p: any) => ({
      path: safeStr(p.path, 300),
      title: safeStr(p.title, 120),
      enteredAt:
        p.enteredAt && !isNaN(new Date(p.enteredAt).getTime())
          ? new Date(p.enteredAt)
          : new Date(),
      durationSec: clampNum(p.durationSec, 0, 86400),
      scrollDepthPct: clampNum(p.scrollDepthPct, 0, 100),
    }));

  const name = safeStr(rawData?.name, 120);
  const company = safeStr(rawData?.company, 160);
  const designation = safeStr(rawData?.designation, 120);
  const requirements = safeStr(rawData?.requirements || rawData?.message, 5000);
  const role = safeStr(rawData?.role, 160);
  const linkedin = safeStr(rawData?.linkedin, 500);
  const coverLetter = safeStr(rawData?.coverLetter, 5000);
  const brochureName = safeStr(rawData?.brochureName, 200);
  const pageUrl = safeStr(rawData?.pageUrl, 1000);
  const pageTitle = safeStr(rawData?.pageTitle, 250);
  const referrer = safeStr(rawData?.referrer || tracking.referrer, 500);
  const landingPage = safeStr(tracking.landingPage, 500);

  // Enrich IP with ISP / ASN / postal / lat-lng (cached, 2.5s timeout, non-fatal)
  const ipIntel = await lookupIpIntelligence(clientCtx.geo.ip).catch(() => null);
  const geo = {
    ip: clientCtx.geo.ip,
    ipMasked: clientCtx.geo.ipMasked,
    ipHash: clientCtx.geo.ipHash,
    country: clientCtx.geo.country || ipIntel?.country || '',
    region: clientCtx.geo.region || ipIntel?.region || '',
    city: clientCtx.geo.city || ipIntel?.city || '',
    postalCode: clientCtx.geo.postalCode || ipIntel?.postalCode || '',
    latitude: clientCtx.geo.latitude ?? ipIntel?.latitude,
    longitude: clientCtx.geo.longitude ?? ipIntel?.longitude,
    ipTimezone: clientCtx.geo.ipTimezone || ipIntel?.timezone || '',
    asn: clientCtx.geo.asn || ipIntel?.asn || '',
    isp: ipIntel?.isp || '',
    org: ipIntel?.org || '',
  };

  const devIn = tracking.device || {};
  const netIn = tracking.network || {};

  // 5. Create Lead document
  const leadDoc = await Lead.create({
    leadType: options.leadType,
    status: 'New',
    priority: getDefaultPriority(options.leadType),
    name,
    email,
    mobile,
    mobileNormalized,
    company,
    designation,
    requirements,
    role,
    linkedin,
    coverLetter,
    brochureName,
    formSource,
    serviceInterest,

    visitorId,
    sessionId,
    pageUrl,
    pagePath,
    pageTitle,
    referrer,
    landingPage,

    utm: {
      source: safeStr(tracking.utm?.source, 150),
      medium: safeStr(tracking.utm?.medium, 150),
      campaign: safeStr(tracking.utm?.campaign, 150),
      term: safeStr(tracking.utm?.term, 150),
      content: safeStr(tracking.utm?.content, 150),
      gclid: safeStr(tracking.utm?.gclid, 200),
      fbclid: safeStr(tracking.utm?.fbclid, 200),
    },

    device: {
      type: clientCtx.device.type,
      browser: clientCtx.device.browser,
      browserVersion: safeStr(devIn.browserVersion, 40) || clientCtx.device.browserVersion || '',
      os: clientCtx.device.os,
      osVersion: safeStr(devIn.osVersion, 40) || clientCtx.device.osVersion || '',
      architecture: safeStr(devIn.architecture, 40),
      model: safeStr(devIn.model, 80),
      platform: safeStr(devIn.platform, 60),
      screenWidth: clampNum(devIn.screenWidth, 0, 10000) || undefined,
      screenHeight: clampNum(devIn.screenHeight, 0, 10000) || undefined,
      physicalScreenWidth: clampNum(devIn.physicalScreenWidth, 0, 20000) || undefined,
      physicalScreenHeight: clampNum(devIn.physicalScreenHeight, 0, 20000) || undefined,
      pixelRatio: clampNum(devIn.pixelRatio, 0, 10) || undefined,
      colorDepth: clampNum(devIn.colorDepth, 0, 64) || undefined,
      cpuCores: clampNum(devIn.cpuCores, 0, 512) || undefined,
      deviceMemoryGb: clampNum(devIn.deviceMemoryGb, 0, 1024) || undefined,
      maxTouchPoints: clampNum(devIn.maxTouchPoints, 0, 64),
      colorScheme: safeStr(devIn.colorScheme, 20),
      reducedMotion: typeof devIn.reducedMotion === 'boolean' ? devIn.reducedMotion : undefined,
      cookiesEnabled: typeof devIn.cookiesEnabled === 'boolean' ? devIn.cookiesEnabled : undefined,
      doNotTrack: safeStr(devIn.doNotTrack, 20),
      language: safeStr(devIn.language, 40),
      languages: Array.isArray(devIn.languages)
        ? devIn.languages.slice(0, 5).map((l: unknown) => safeStr(l, 20)).filter(Boolean)
        : [],
      timezone: safeStr(devIn.timezone, 80),
      timezoneOffsetMin:
        typeof devIn.timezoneOffsetMin === 'number' && Number.isFinite(devIn.timezoneOffsetMin)
          ? clampNum(devIn.timezoneOffsetMin, -900, 900)
          : undefined,
    },

    network: {
      type: safeStr(netIn.type, 30),
      effectiveType: safeStr(netIn.effectiveType, 20),
      downlinkMbps: clampNum(netIn.downlinkMbps, 0, 10000) || undefined,
      rttMs: clampNum(netIn.rttMs, 0, 60000) || undefined,
      saveData: typeof netIn.saveData === 'boolean' ? netIn.saveData : undefined,
    },

    geo,

    engagementSnapshot: {
      pagesVisitedCount: clampNum(
        tracking.engagementSnapshot?.pagesVisitedCount || pageJourney.length,
        0,
        1000
      ),
      totalTimeOnSiteSec: clampNum(
        tracking.engagementSnapshot?.totalTimeOnSiteSec,
        0,
        86400
      ),
      currentPageTimeSec: clampNum(
        tracking.engagementSnapshot?.currentPageTimeSec,
        0,
        86400
      ),
      maxScrollDepthPct: clampNum(
        tracking.engagementSnapshot?.maxScrollDepthPct,
        0,
        100
      ),
      pageJourney,
    },

    isRepeatLead: previousLeadCount > 0,
    previousLeadCount,
    statusHistory: [{ status: 'New', changedAt: new Date(), note: 'Lead submitted' }],
  });

  // 6. Link lead to VisitorSession if sessionId exists
  if (sessionId) {
    VisitorSession.updateOne(
      { sessionId },
      { $addToSet: { convertedLeadIds: leadDoc._id } }
    ).catch((e) => console.error('VisitorSession link error:', e));
  }

  // 7. Send emails if configured
  if (options.sendAdminEmail || options.sendUserEmail) {
    try {
      const transporter = createTransporter();
      const emailPayload = {
        name,
        company,
        designation,
        email,
        mobile,
        requirements,
        role,
        linkedin,
        coverLetter,
        brochureName,
        pageUrl,
        pagePath,
        pageTitle,
        referrer,
        submissionTime: safeStr(rawData?.submissionTime, 60),
        formType: options.leadType,
        utm: leadDoc.utm,
        device: leadDoc.device,
        geo: leadDoc.geo,
        formSource,
        isRepeatLead: leadDoc.isRepeatLead,
        pagesVisitedCount: leadDoc.engagementSnapshot?.pagesVisitedCount,
      };
      const senderName = sanitizeHeader(getDynamicSenderName(emailPayload));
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
            subject: sanitizeHeader(getDynamicEmailSubject(emailPayload)),
            text: formatAdminEmailText(emailPayload),
            html: formatAdminEmailHtml(emailPayload),
          });
        }
      }

      if (options.sendUserEmail && email && options.userEmailSubject) {
        await transporter.sendMail({
          from: fromHeader,
          to: email,
          subject: sanitizeHeader(options.userEmailSubject),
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
          emailError: safeStr(emailErr?.message || 'Email delivery failed', 300),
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
