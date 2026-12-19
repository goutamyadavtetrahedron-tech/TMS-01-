import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import AnalyticsEvent from '@/models/AnalyticsEvent';
import VisitorSession from '@/models/VisitorSession';
import Lead from '@/models/Lead';
import { requireAdminSession, unauthorizedResponse } from '@/lib/adminAuth';
import { checkRateLimit, extractClientContext } from '@/lib/trackingServer';

export async function POST(request: NextRequest) {
  try {
    const clientCtx = extractClientContext(request);
    if (clientCtx.isBot) {
      return NextResponse.json({ success: true, skipped: 'bot' });
    }

    const allowed = checkRateLimit(
      `ana:${clientCtx.geo.ipHash || 'anon'}`,
      120,
      60 * 1000
    );
    if (!allowed) {
      return NextResponse.json({ success: true, skipped: 'rate_limit' });
    }

    const body = await request.json();
    const events = Array.isArray(body?.events) ? body.events : [body];
    if (!events.length) {
      return NextResponse.json({ success: true });
    }

    await connectDB();

    const now = new Date();
    const docsToInsert: any[] = [];

    for (const ev of events.slice(0, 20)) {
      if (!ev?.visitorId || !ev?.sessionId || !ev?.eventType || !ev?.path) {
        continue;
      }

      const path = String(ev.path).slice(0, 500);
      if (path.startsWith('/dashboard')) continue;

      docsToInsert.push({
        visitorId: String(ev.visitorId).slice(0, 100),
        sessionId: String(ev.sessionId).slice(0, 100),
        eventType: ev.eventType,
        path,
        title: String(ev.title || '').slice(0, 300),
        label: String(ev.label || '').slice(0, 200),
        metadata: ev.metadata || {},
        utmSource: ev.utm?.source || '',
        deviceType: clientCtx.device.type,
        country: clientCtx.geo.country,
        createdAt: now,
      });

      // Upsert compact VisitorSession
      const sessionId = String(ev.sessionId).slice(0, 100);
      const visitorId = String(ev.visitorId).slice(0, 100);

      const incFields: Record<string, number> = {};
      if (ev.eventType === 'page_view') incFields.pageCount = 1;
      if (ev.eventType === 'whatsapp_click') incFields['microConversions.whatsapp'] = 1;
      if (ev.eventType === 'phone_click') incFields['microConversions.phone'] = 1;
      if (ev.eventType === 'email_click') incFields['microConversions.email'] = 1;
      if (ev.eventType === 'brochure_download') incFields['microConversions.brochure'] = 1;
      if (ev.eventType === 'modal_open') incFields['microConversions.modalOpen'] = 1;
      if (ev.eventType === 'form_start') incFields['microConversions.formStart'] = 1;
      if (ev.eventType === 'search') incFields['microConversions.search'] = 1;

      const durationDelta = Number(ev.metadata?.durationDeltaSec) || 0;
      if (durationDelta > 0 && durationDelta < 3600) {
        incFields.totalDurationSec = durationDelta;
      }

      const scrollPct = Math.min(100, Math.max(0, Number(ev.metadata?.scrollDepthPct) || 0));

      const updateOps: any = {
        $setOnInsert: {
          sessionId,
          visitorId,
          landingPage: ev.landingPage || path,
          referrer: ev.referrer || '',
          utm: ev.utm || {},
          device: {
            type: clientCtx.device.type,
            browser: clientCtx.device.browser,
            os: clientCtx.device.os,
            screenWidth: ev.device?.screenWidth,
            screenHeight: ev.device?.screenHeight,
            language: ev.device?.language || '',
            timezone: ev.device?.timezone || '',
          },
          geo: {
            country: clientCtx.geo.country,
            region: clientCtx.geo.region,
            city: clientCtx.geo.city,
            ipHash: clientCtx.geo.ipHash,
          },
          startedAt: now,
        },
        $set: {
          lastActivityAt: now,
          exitPage: path,
        },
      };

      if (Object.keys(incFields).length > 0) {
        updateOps.$inc = incFields;
      }
      if (scrollPct > 0) {
        updateOps.$max = { maxScrollDepthPct: scrollPct };
      }

      await VisitorSession.updateOne({ sessionId }, updateOps, { upsert: true });

      // Update per-page stats inside VisitorSession
      if (ev.eventType === 'page_view' || ev.eventType === 'page_engagement') {
        const pageUpdated = await VisitorSession.updateOne(
          { sessionId, 'pages.path': path },
          {
            $set: { 'pages.$.lastVisitedAt': now },
            ...(ev.eventType === 'page_view' ? { $inc: { 'pages.$.views': 1 } } : {}),
            ...(durationDelta > 0 && durationDelta < 3600
              ? { $inc: { 'pages.$.durationSec': durationDelta } }
              : {}),
            ...(scrollPct > 0 ? { $max: { 'pages.$.maxScrollPct': scrollPct } } : {}),
          }
        );

        if (pageUpdated.matchedCount === 0) {
          await VisitorSession.updateOne(
            { sessionId },
            {
              $push: {
                pages: {
                  $each: [
                    {
                      path,
                      title: String(ev.title || '').slice(0, 200),
                      views: 1,
                      durationSec: durationDelta,
                      maxScrollPct: scrollPct,
                      firstVisitedAt: now,
                      lastVisitedAt: now,
                    },
                  ],
                  $slice: -50,
                },
              },
            }
          );
        }
      }
    }

    if (docsToInsert.length > 0) {
      await AnalyticsEvent.insertMany(docsToInsert, { ordered: false });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('POST /api/analytics error:', error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  const session = await requireAdminSession(request);
  if (!session) return unauthorizedResponse();

  try {
    await connectDB();

    const range = request.nextUrl.searchParams.get('range') || '30d';
    const days = range === '7d' ? 7 : range === '90d' ? 90 : range === 'all' ? 0 : 30;
    const since = days > 0 ? new Date(Date.now() - days * 24 * 60 * 60 * 1000) : null;

    const sessionMatch: any = since ? { startedAt: { $gte: since } } : {};
    const eventMatch: any = since ? { createdAt: { $gte: since } } : {};
    const leadMatch: any = since ? { createdAt: { $gte: since } } : {};

    const [
      sessionOverview,
      totalLeads,
      dailyEvents,
      dailyLeads,
      topPagesAgg,
      sourcesAgg,
      devicesAgg,
      geoAgg,
      eventCountsAgg,
    ] = await Promise.all([
      VisitorSession.aggregate([
        { $match: sessionMatch },
        {
          $group: {
            _id: null,
            totalSessions: { $sum: 1 },
            uniqueVisitors: { $addToSet: '$visitorId' },
            totalPageViews: { $sum: '$pageCount' },
            avgDurationSec: { $avg: '$totalDurationSec' },
            avgScrollPct: { $avg: '$maxScrollDepthPct' },
          },
        },
      ]),
      Lead.countDocuments(leadMatch),
      AnalyticsEvent.aggregate([
        { $match: eventMatch },
        {
          $group: {
            _id: {
              date: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
              type: '$eventType',
            },
            count: { $sum: 1 },
          },
        },
      ]),
      Lead.aggregate([
        { $match: leadMatch },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            count: { $sum: 1 },
          },
        },
      ]),
      VisitorSession.aggregate([
        { $match: sessionMatch },
        { $unwind: '$pages' },
        {
          $group: {
            _id: '$pages.path',
            views: { $sum: '$pages.views' },
            sessions: { $sum: 1 },
            avgDurationSec: { $avg: '$pages.durationSec' },
            avgScrollPct: { $avg: '$pages.maxScrollPct' },
          },
        },
        { $sort: { views: -1 } },
        { $limit: 15 },
      ]),
      VisitorSession.aggregate([
        { $match: sessionMatch },
        {
          $group: {
            _id: {
              utmSource: '$utm.source',
              referrer: '$referrer',
            },
            sessions: { $sum: 1 },
            conversions: {
              $sum: { $cond: [{ $gt: [{ $size: '$convertedLeadIds' }, 0] }, 1, 0] },
            },
          },
        },
        { $sort: { sessions: -1 } },
        { $limit: 12 },
      ]),
      VisitorSession.aggregate([
        { $match: sessionMatch },
        { $group: { _id: '$device.type', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      VisitorSession.aggregate([
        { $match: { ...sessionMatch, 'geo.country': { $ne: '' } } },
        {
          $group: {
            _id: { country: '$geo.country', city: '$geo.city' },
            count: { $sum: 1 },
          },
        },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ]),
      AnalyticsEvent.aggregate([
        { $match: eventMatch },
        { $group: { _id: '$eventType', count: { $sum: 1 } } },
      ]),
    ]);

    const ov = sessionOverview[0] || {
      totalSessions: 0,
      uniqueVisitors: [],
      totalPageViews: 0,
      avgDurationSec: 0,
      avgScrollPct: 0,
    };

    const uniqueVisitorsCount = Array.isArray(ov.uniqueVisitors)
      ? ov.uniqueVisitors.length
      : 0;
    const conversionRate =
      ov.totalSessions > 0
        ? Number(((totalLeads / ov.totalSessions) * 100).toFixed(2))
        : 0;

    // Build daily series map
    const dailyMap: Record<
      string,
      { date: string; pageViews: number; microConversions: number; leads: number }
    > = {};
    dailyEvents.forEach((item: any) => {
      const date = item._id.date;
      if (!dailyMap[date]) {
        dailyMap[date] = { date, pageViews: 0, microConversions: 0, leads: 0 };
      }
      if (item._id.type === 'page_view') {
        dailyMap[date].pageViews += item.count;
      } else if (item._id.type !== 'page_engagement') {
        dailyMap[date].microConversions += item.count;
      }
    });
    dailyLeads.forEach((item: any) => {
      const date = item._id;
      if (!dailyMap[date]) {
        dailyMap[date] = { date, pageViews: 0, microConversions: 0, leads: 0 };
      }
      dailyMap[date].leads += item.count;
    });

    const dailySeries = Object.values(dailyMap).sort((a, b) =>
      a.date.localeCompare(b.date)
    );

    const eventMap: Record<string, number> = {};
    eventCountsAgg.forEach((e: any) => {
      eventMap[e._id] = e.count;
    });

    const trafficSources = sourcesAgg.map((s: any) => {
      let label = 'Direct';
      if (s._id?.utmSource) {
        label = `UTM: ${s._id.utmSource}`;
      } else if (s._id?.referrer) {
        try {
          label = new URL(s._id.referrer).hostname.replace(/^www\./, '');
        } catch {
          label = s._id.referrer;
        }
      }
      return {
        source: label,
        sessions: s.sessions,
        conversions: s.conversions,
      };
    });

    return NextResponse.json({
      success: true,
      data: {
        overview: {
          uniqueVisitors: uniqueVisitorsCount,
          totalSessions: ov.totalSessions,
          totalPageViews: ov.totalPageViews,
          avgDurationSec: Math.round(ov.avgDurationSec || 0),
          avgScrollPct: Math.round(ov.avgScrollPct || 0),
          totalLeads,
          conversionRate,
        },
        dailySeries,
        topPages: topPagesAgg.map((p: any) => ({
          path: p._id,
          views: p.views,
          sessions: p.sessions,
          avgDurationSec: Math.round(p.avgDurationSec || 0),
          avgScrollPct: Math.round(p.avgScrollPct || 0),
        })),
        trafficSources,
        devices: devicesAgg.map((d: any) => ({
          type: d._id || 'unknown',
          count: d.count,
        })),
        geography: geoAgg.map((g: any) => ({
          country: g._id?.country || 'Unknown',
          city: g._id?.city || '',
          count: g.count,
        })),
        microConversions: {
          whatsapp: eventMap.whatsapp_click || 0,
          phone: eventMap.phone_click || 0,
          email: eventMap.email_click || 0,
          brochure: eventMap.brochure_download || 0,
          search: eventMap.search || 0,
          social: eventMap.social_click || 0,
        },
        formFunnel: {
          sessions: ov.totalSessions,
          modalOpens: eventMap.modal_open || 0,
          formStarts: eventMap.form_start || 0,
          formSubmits: totalLeads,
        },
      },
    });
  } catch (error: any) {
    console.error('GET /api/analytics error:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to fetch analytics' },
      { status: 500 }
    );
  }
}
