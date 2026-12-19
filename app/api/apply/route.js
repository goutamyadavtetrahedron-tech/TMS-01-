import { NextResponse } from 'next/server';
import { processLeadSubmission } from '@/lib/leadService';
import { escapeHtml, sanitizeHeader } from '@/lib/emailHelper';

export async function POST(req) {
  try {
    const data = await req.json().catch(() => null);
    if (!data || typeof data !== 'object') {
      return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
    }

    const { name, email, mobile, coverLetter, role } = data;

    if (
      typeof name !== 'string' || !name.trim() ||
      typeof email !== 'string' || !email.trim() ||
      typeof mobile !== 'string' || !mobile.trim() ||
      typeof coverLetter !== 'string' || !coverLetter.trim()
    ) {
      return NextResponse.json(
        { error: 'Missing required fields.' },
        { status: 400 }
      );
    }

    const roleLabel = typeof role === 'string' && role.trim() ? role.trim() : 'Career Opportunity';
    const safeName = escapeHtml(name.trim());
    const safeRole = escapeHtml(roleLabel);

    const result = await processLeadSubmission(req, data, {
      leadType: 'apply',
      sendAdminEmail: true,
      sendUserEmail: true,
      adminEmailTo: process.env.CAREER_RECEIVER || 'hrd@tetrahedron.in',
      userEmailSubject: sanitizeHeader(`Application Received: ${roleLabel}`),
      userEmailText: `Dear ${name.trim()},\n\nThank you for applying for the ${roleLabel} position at Tetrahedron.\n\nWe have received your application and will review it shortly.\n\nBest regards,\nTetrahedron Team`,
      userEmailHtml: `<p>Dear ${safeName},</p><p>Thank you for applying for the <strong>${safeRole}</strong> position at Tetrahedron.</p><p>We have received your application and will review it shortly.</p><p>Best regards,<br/>Tetrahedron Team</p>`,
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
