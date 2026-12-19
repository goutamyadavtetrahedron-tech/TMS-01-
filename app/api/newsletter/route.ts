import { NextResponse } from 'next/server';
import { processLeadSubmission } from '@/lib/leadService';

export async function POST(req: Request) {
  try {
    const data = await req.json().catch(() => null);
    const email = typeof data?.email === 'string' ? data.email.trim() : '';

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    const result = await processLeadSubmission(
      req,
      {
        ...data,
        email,
        formSource: data.formSource || 'Newsletter / Quick Email',
      },
      {
        leadType: 'newsletter',
        sendAdminEmail: false,
        sendUserEmail: false,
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
