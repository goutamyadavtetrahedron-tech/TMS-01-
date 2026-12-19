import { NextResponse } from 'next/server';
import { processLeadSubmission } from '@/lib/leadService';
import { escapeHtml, sanitizeHeader } from '@/lib/emailHelper';

export async function POST(req) {
  try {
    const data = await req.json().catch(() => null);
    if (!data || typeof data !== 'object') {
      return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
    }

    const { name, company, email, mobile } = data;
    const requirements = data.requirements || data.message;

    if (
      typeof name !== 'string' || !name.trim() ||
      typeof company !== 'string' || !company.trim() ||
      typeof email !== 'string' || !email.trim() ||
      typeof mobile !== 'string' || !mobile.trim() ||
      typeof requirements !== 'string' || !requirements.trim()
    ) {
      return NextResponse.json(
        { error: 'Missing required fields.' },
        { status: 400 }
      );
    }

    const safeName = escapeHtml(name.trim());
    const safeReq = escapeHtml(requirements.trim()).replace(/\n/g, '<br/>');

    const payload = { ...data, requirements };
    const result = await processLeadSubmission(req, payload, {
      leadType: 'contact',
      sendAdminEmail: true,
      sendUserEmail: true,
      adminEmailTo: process.env.CONTACT_RECEIVER || process.env.SMTP_USER,
      userEmailSubject: sanitizeHeader('Thank you for contacting us!'),
      userEmailText: `Dear ${name.trim()},\n\nThank you for reaching out to us. We have received your message and will get back to you soon.\n\nYour message:\n${requirements.trim()}\n\nBest regards,\nTetrahedron Team`,
      userEmailHtml: `<p>Dear ${safeName},</p><p>Thank you for reaching out to us. We have received your message and will get back to you soon.</p><p><strong>Your message:</strong><br/>${safeReq}</p><p>Best regards,<br/>Tetrahedron Team</p>`,
    });

    return NextResponse.json(result);
  } catch (error) {
    const status = error?.status || 500;
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status }
    );
  }
}
