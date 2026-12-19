import { NextResponse } from 'next/server';
import { processLeadSubmission } from '@/lib/leadService';

export async function POST(req) {
  try {
    const data = await req.json();
    const { name, email, mobile, coverLetter, role } = data;

    if (!name || !email || !mobile || !coverLetter) {
      return NextResponse.json(
        { error: 'Missing required fields.' },
        { status: 400 }
      );
    }

    const result = await processLeadSubmission(req, data, {
      leadType: 'apply',
      sendAdminEmail: true,
      sendUserEmail: true,
      adminEmailTo: process.env.CAREER_RECEIVER || 'hrd@tetrahedron.in',
      userEmailSubject: `Application Received: ${role || 'Career Opportunity'}`,
      userEmailText: `Dear ${name},\n\nThank you for applying for the ${role || 'Career Opportunity'} position at Tetrahedron.\n\nWe have received your application and will review it shortly.\n\nBest regards,\nTetrahedron Team`,
      userEmailHtml: `<p>Dear ${name},</p><p>Thank you for applying for the <strong>${role || 'Career Opportunity'}</strong> position at Tetrahedron.</p><p>We have received your application and will review it shortly.</p><p>Best regards,<br/>Tetrahedron Team</p>`,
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
