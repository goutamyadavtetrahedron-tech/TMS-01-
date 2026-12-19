import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Lead from '@/models/Lead';
import { requireAdminSession, unauthorizedResponse } from '@/lib/adminAuth';
import { buildLeadFilter } from '@/lib/leadFilter';

export async function GET(request: NextRequest) {
  const session = await requireAdminSession(request);
  if (!session) return unauthorizedResponse();

  try {
    await connectDB();

    const searchParams = request.nextUrl.searchParams;
    const filter = buildLeadFilter(searchParams);

    const page = Math.max(1, Number(searchParams.get('page')) || 1);
    const limit = Math.min(100, Math.max(1, Number(searchParams.get('limit')) || 20));
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const sortOrder = searchParams.get('sortOrder') === 'asc' ? 1 : -1;

    const allowedSortFields: Record<string, string> = {
      createdAt: 'createdAt',
      name: 'name',
      status: 'status',
      priority: 'priority',
    };
    const sortField = allowedSortFields[sortBy] || 'createdAt';

    // Scope summary counts by leadType if provided (without status filter)
    const summaryMatch: Record<string, any> = {};
    const leadTypeParam = searchParams.get('leadType');
    if (leadTypeParam && leadTypeParam !== 'all') {
      const types = leadTypeParam.split(',').map((t) => t.trim()).filter(Boolean);
      summaryMatch.leadType = types.length > 1 ? { $in: types } : types[0];
    }

    const [leads, total, statusCounts, typeCounts, newBadges, distinctSources, distinctServices, distinctRoles] = await Promise.all([
      Lead.find(filter)
        .sort({ [sortField]: sortOrder })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Lead.countDocuments(filter),
      Lead.aggregate([
        { $match: summaryMatch },
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
      Lead.aggregate([
        { $group: { _id: '$leadType', count: { $sum: 1 } } },
      ]),
      Lead.aggregate([
        { $match: { status: 'New' } },
        { $group: { _id: '$leadType', count: { $sum: 1 } } },
      ]),
      Lead.distinct('utm.source', { 'utm.source': { $nin: ['', null] } }),
      Lead.distinct('serviceInterest', { serviceInterest: { $nin: ['', null] } }),
      Lead.distinct('role', { leadType: 'apply', role: { $nin: ['', null] } }),
    ]);

    const statusMap: Record<string, number> = {
      New: 0,
      Contacted: 0,
      Qualified: 0,
      Converted: 0,
      Lost: 0,
    };
    statusCounts.forEach((s: any) => {
      if (s._id) statusMap[s._id] = s.count;
    });

    const typeMap: Record<string, number> = {
      contact: 0,
      apply: 0,
      brochure: 0,
      newsletter: 0,
    };
    typeCounts.forEach((t: any) => {
      if (t._id) typeMap[t._id] = t.count;
    });

    const newBadgeMap: Record<string, number> = {
      contact: 0,
      apply: 0,
      brochure: 0,
      newsletter: 0,
    };
    newBadges.forEach((n: any) => {
      if (n._id) newBadgeMap[n._id] = n.count;
    });

    return NextResponse.json({
      success: true,
      data: leads,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
      summary: {
        statusCounts: statusMap,
        typeCounts: typeMap,
        newBusinessLeads:
          newBadgeMap.contact + newBadgeMap.brochure + newBadgeMap.newsletter,
        newApplications: newBadgeMap.apply,
        distinctRolesCount: distinctRoles.length,
      },
      filterOptions: {
        sources: distinctSources.sort(),
        serviceInterests: distinctServices.sort(),
        roles: distinctRoles.sort(),
      },
    });
  } catch (error: any) {
    console.error('GET /api/leads error:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to fetch leads' },
      { status: 500 }
    );
  }
}
