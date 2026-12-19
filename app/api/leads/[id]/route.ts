import { NextRequest, NextResponse } from 'next/server';
import mongoose from 'mongoose';
import connectDB from '@/lib/mongodb';
import Lead from '@/models/Lead';
import VisitorSession from '@/models/VisitorSession';
import { requireAdminSession, unauthorizedResponse } from '@/lib/adminAuth';
import { leadUpdateSchema } from '@/lib/validations';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await requireAdminSession(request);
  if (!session) return unauthorizedResponse();

  try {
    await connectDB();
    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid lead ID' },
        { status: 400 }
      );
    }

    const lead = await Lead.findById(id).lean();
    if (!lead) {
      return NextResponse.json(
        { success: false, error: 'Lead not found' },
        { status: 404 }
      );
    }

    // Fetch related previous leads & visitor sessions
    const orQuery: any[] = [];
    if (lead.email) orQuery.push({ email: lead.email });
    if (lead.visitorId) orQuery.push({ visitorId: lead.visitorId });

    const [relatedLeads, visitorSessions] = await Promise.all([
      orQuery.length > 0
        ? Lead.find({ _id: { $ne: lead._id }, $or: orQuery })
            .sort({ createdAt: -1 })
            .limit(10)
            .select('leadType status formSource pagePath createdAt')
            .lean()
        : [],
      lead.visitorId
        ? VisitorSession.find({ visitorId: lead.visitorId })
            .sort({ lastActivityAt: -1 })
            .limit(5)
            .lean()
        : [],
    ]);

    return NextResponse.json({
      success: true,
      data: lead,
      relatedLeads,
      visitorSessions,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to fetch lead' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await requireAdminSession(request);
  if (!session) return unauthorizedResponse();

  try {
    await connectDB();
    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid lead ID' },
        { status: 400 }
      );
    }
    const body = await request.json();

    const { error, value } = leadUpdateSchema.validate(body);
    if (error) {
      return NextResponse.json(
        { success: false, error: error.details[0].message },
        { status: 400 }
      );
    }

    const lead = await Lead.findById(id);
    if (!lead) {
      return NextResponse.json(
        { success: false, error: 'Lead not found' },
        { status: 404 }
      );
    }

    if (value.status && value.status !== lead.status) {
      lead.status = value.status;
      lead.statusHistory.push({
        status: value.status,
        changedAt: new Date(),
        note: `Updated by ${session.email}`,
      });
    }

    if (value.priority) {
      lead.priority = value.priority;
    }

    if (value.note) {
      lead.notes.push({
        text: value.note,
        author: value.author || session.email || 'Admin',
        createdAt: new Date(),
      });
    }

    await lead.save();

    return NextResponse.json({ success: true, data: lead });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to update lead' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await requireAdminSession(request);
  if (!session) return unauthorizedResponse();

  try {
    await connectDB();
    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid lead ID' },
        { status: 400 }
      );
    }
    const deleted = await Lead.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, error: 'Lead not found' },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to delete lead' },
      { status: 500 }
    );
  }
}
