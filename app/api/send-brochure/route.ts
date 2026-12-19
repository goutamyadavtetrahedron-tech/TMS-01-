import { NextResponse } from 'next/server';
import { processLeadSubmission } from '@/lib/leadService';

export async function POST(req: Request) {
  try {
    const data = await req.json().catch(() => null);
    if (!data || typeof data !== 'object') {
      return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
    }
    const { name, email, mobile, company, designation } = data;

    if (
      typeof name !== 'string' || !name.trim() ||
      typeof email !== 'string' || !email.trim() ||
      typeof mobile !== 'string' || !mobile.trim() ||
      typeof company !== 'string' || !company.trim()
    ) {
      return NextResponse.json(
        { error: 'Missing required fields.' },
        { status: 400 }
      );
    }

    const result = await processLeadSubmission(
      req,
      {
        ...data,
        designation: designation || '',
        brochureName:
          data.brochureName || 'Tetrahedron Technical Brochure',
        formSource:
          data.formSource || data.pageSource || 'Brochure Download Modal',
      },
      {
        leadType: 'brochure',
        sendAdminEmail: true,
        sendUserEmail: false,
        adminEmailTo: process.env.CONTACT_RECEIVER || process.env.SMTP_USER,
      }
    );

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || 'Unknown error' },
      { status: error?.status || 500 }
    );
  }
}
