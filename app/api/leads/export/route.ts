import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Lead from '@/models/Lead';
import { requireAdminSession, unauthorizedResponse } from '@/lib/adminAuth';
import { buildLeadFilter } from '@/lib/leadFilter';

function escapeCsvCell(val: unknown): string {
  const str = String(val ?? '').replace(/\r?\n/g, ' ');
  // Prevent CSV formula injection
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function GET(request: NextRequest) {
  const session = await requireAdminSession(request);
  if (!session) return unauthorizedResponse();

  try {
    await connectDB();
    const filter = buildLeadFilter(request.nextUrl.searchParams);
    const leads = await Lead.find(filter).sort({ createdAt: -1 }).limit(5000).lean();

    const headers = [
      'ID',
      'Date (IST)',
      'Type',
      'Status',
      'Priority',
      'Name',
      'Email',
      'Mobile',
      'Company',
      'Designation',
      'Role (Career)',
      'Service Interest',
      'Form Source',
      'Requirements / Cover Letter',
      'Page Path',
      'Landing Page',
      'Referrer',
      'UTM Source',
      'UTM Medium',
      'UTM Campaign',
      'UTM Term',
      'UTM Content',
      'GCLID',
      'FBCLID',
      'Device',
      'Browser',
      'OS',
      'Screen',
      'CPU Cores',
      'RAM (GB)',
      'Network',
      'IP Address',
      'ISP / Org',
      'Country',
      'Region',
      'City',
      'Postal Code',
      'Timezone',
      'Language',
      'Pages Visited',
      'Time on Site (s)',
      'Repeat Lead',
    ];

    const rows = leads.map((l: any) => [
      l._id,
      l.createdAt ? new Date(l.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) : '',
      l.leadType,
      l.status,
      l.priority,
      l.name,
      l.email,
      l.mobile,
      l.company,
      l.designation,
      l.role,
      l.serviceInterest,
      l.formSource,
      l.requirements || l.coverLetter || '',
      l.pagePath,
      l.landingPage,
      l.referrer,
      l.utm?.source || '',
      l.utm?.medium || '',
      l.utm?.campaign || '',
      l.utm?.term || '',
      l.utm?.content || '',
      l.utm?.gclid || '',
      l.utm?.fbclid || '',
      l.device?.type || '',
      [l.device?.browser, l.device?.browserVersion].filter(Boolean).join(' '),
      [l.device?.os, l.device?.osVersion].filter(Boolean).join(' '),
      l.device?.physicalScreenWidth
        ? `${l.device.physicalScreenWidth}x${l.device.physicalScreenHeight}`
        : l.device?.screenWidth
        ? `${l.device.screenWidth}x${l.device.screenHeight}`
        : '',
      l.device?.cpuCores || '',
      l.device?.deviceMemoryGb || '',
      [l.network?.type, l.network?.effectiveType].filter(Boolean).join(' / '),
      l.geo?.ip || l.geo?.ipMasked || '',
      l.geo?.isp || l.geo?.org || '',
      l.geo?.country || '',
      l.geo?.region || '',
      l.geo?.city || '',
      l.geo?.postalCode || '',
      l.device?.timezone || l.geo?.ipTimezone || '',
      l.device?.language || '',
      l.engagementSnapshot?.pagesVisitedCount || 0,
      l.engagementSnapshot?.totalTimeOnSiteSec || 0,
      l.isRepeatLead ? 'Yes' : 'No',
    ]);

    const csv =
      '\uFEFF' +
      [
        headers.map(escapeCsvCell).join(','),
        ...rows.map((r) => r.map(escapeCsvCell).join(',')),
      ].join('\n');

    const dateTag = new Date().toISOString().slice(0, 10);
    return new NextResponse(csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="tetrahedron-leads-${dateTag}.csv"`,
        ...(leads.length === 5000 ? { 'X-Export-Truncated': 'true' } : {}),
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Export failed' },
      { status: 500 }
    );
  }
}
