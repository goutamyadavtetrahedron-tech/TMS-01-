import { NextResponse } from 'next/server';
import { processLeadSubmission } from '@/lib/leadService';

export async function POST(req) {
  try {
    const data = await req.json();
    const { name, company, email, mobile } = data;
    const requirements = data.requirements || data.message;

    if (!name || !company || !email || !mobile || !requirements) {
      return NextResponse.json(
        { error: 'Missing required fields.' },
        { status: 400 }
      );
    }

    const payload = { ...data, requirements };
    const result = await processLeadSubmission(req, payload, {
      leadType: 'contact',
      sendAdminEmail: true,
      sendUserEmail: true,
      adminEmailTo: process.env.CONTACT_RECEIVER || process.env.SMTP_USER,
      userEmailSubject: 'Thank you for contacting us!',
      userEmailText: `Dear ${name},\n\nThank you for reaching out to us. We have received your message and will get back to you soon.\n\nYour message:\n${requirements}\n\nBest regards,\nTetrahedron Team`,
      userEmailHtml: `<p>Dear ${name},</p><p>Thank you for reaching out to us. We have received your message and will get back to you soon.</p><p><strong>Your message:</strong><br/>${requirements}</p><p>Best regards,<br/>Tetrahedron Team</p>`,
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
