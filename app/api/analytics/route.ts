import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import AnalyticsEvent from '@/models/AnalyticsEvent';
import VisitorSession from '@/models/VisitorSession';
import Lead from '@/models/Lead';
import { requireAdminSession, unauthorizedResponse } from '@/lib/adminAuth';
import { checkRateLimit, extractClientContext } from '@/lib/trackingServer';

const ALLOWED_EVENT_TYPES = new Set([
  'page_view',
  'page_engagement',
  'whatsapp_click',
  'phone_click',
  'email_click',
  'cta_click',
  'modal_open',
  'form_start',
  'form_submit',
  'form_error',
  'brochure_download',
  'search',
  'social_click',
]);

function safeStr(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function clampNum(val: unknown, min: number, max: number): number {
  const n = Number(val);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

function sanitizeMetadata(raw: any): Record<string, any> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out: Record<string, any> = {};
  if (raw.durationDeltaSec !== undefined) {
    out.durationDeltaSec = clampNum(raw.durationDeltaSec, 0, 3600);
  }
  if (raw.scrollDepthPct !== undefined) {
    out.scrollDepthPct = clampNum(raw.scrollDepthPct, 0, 100);
  }
  if (typeof raw.href === 'string') out.href = raw.href.slice(0, 300);
  if (typeof raw.formType === 'string') out.formType = raw.formType.slice(0, 60);
  return out;
}

function sanitizeUtm(raw: any) {
  return {
    source: safeStr(raw?.source, 150),
    medium: safeStr(raw?.medium, 150),
    campaign: safeStr(raw?.campaign, 150),
    term: safeStr(raw?.term, 150),
    content: safeStr(raw?.content, 150),
    gclid: safeStr(raw?.gclid, 200),
    fbclid: safeStr(raw?.fbclid, 200),
  };
}

function formatDateIST(date: Date): string {
  return date.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }); // YYYY-MM-DD
}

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

    const body = await request.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ success: true, skipped: 'empty' });
    }
    const events = Array.isArray(body?.events) ? body.events : [body];
    if (!events.length) {
      return NextResponse.json({ success: true });
    }

    await connectDB();

    const now = new Date();
    const docsToInsert: any[] = [];

    for (const ev of events.slice(0, 20)) {
      if (
        !ev?.visitorId ||
        !ev?.sessionId ||
        !ev?.eventType ||
        !ev?.path ||
        !ALLOWED_EVENT_TYPES.has(ev.eventType)
      ) {
        continue;
      }

      const path = safeStr(String(ev.path), 500);
      const lowerPath = path.toLowerCase();
      if (
        !path ||
        lowerPath === '/dashboard' ||
        lowerPath.startsWith('/dashboard/') ||
        lowerPath === '/admin' ||
        lowerPath.startsWith('/admin/')
      ) {
        continue;
      }

      const sessionId = safeStr(String(ev.sessionId), 100);
      const visitorId = safeStr(String(ev.visitorId), 100);
      const utm = sanitizeUtm(ev.utm);
      const metadata = sanitizeMetadata(ev.metadata);

      docsToInsert.push({
        visitorId,
        sessionId,
        eventType: ev.eventType,
        path,
        title: safeStr(ev.title, 200),
        label: safeStr(ev.label, 200),
        metadata,
        utmSource: utm.source,
        deviceType: clientCtx.device.type,
        country: clientCtx.geo.country,
        createdAt: now,
      });

      const incFields: Record<string, number> = {};
      if (ev.eventType === 'page_view') incFields.pageCount = 1;
      if (ev.eventType === 'whatsapp_click') incFields['microConversions.whatsapp'] = 1;
      if (ev.eventType === 'phone_click') incFields['microConversions.phone'] = 1;
      if (ev.eventType === 'email_click') incFields['microConversions.email'] = 1;
      if (ev.eventType === 'brochure_download') incFields['microConversions.brochure'] = 1;
      if (ev.eventType === 'modal_open') incFields['microConversions.modalOpen'] = 1;
      if (ev.eventType === 'form_start') incFields['microConversions.formStart'] = 1;
      if (ev.eventType === 'search') incFields['microConversions.search'] = 1;

      const durationDelta = metadata.durationDeltaSec || 0;
      if (durationDelta > 0) {
        incFields.totalDurationSec = durationDelta;
      }

      const scrollPct = metadata.scrollDepthPct || 0;

      const setOnInsert = {
        sessionId,
        visitorId,
        landingPage: safeStr(ev.landingPage || path, 500),
        referrer: safeStr(ev.referrer, 500),
        utm,
        device: {
          type: clientCtx.device.type,
          browser: clientCtx.device.browser,
          browserVersion: safeStr(ev.device?.browserVersion, 40) || clientCtx.device.browserVersion || '',
          os: clientCtx.device.os,
          osVersion: safeStr(ev.device?.osVersion, 40) || clientCtx.device.osVersion || '',
          architecture: safeStr(ev.device?.architecture, 40),
          model: safeStr(ev.device?.model, 80),
          platform: safeStr(ev.device?.platform, 60),
          screenWidth: clampNum(ev.device?.screenWidth, 0, 10000) || undefined,
          screenHeight: clampNum(ev.device?.screenHeight, 0, 10000) || undefined,
          physicalScreenWidth: clampNum(ev.device?.physicalScreenWidth, 0, 20000) || undefined,
          physicalScreenHeight: clampNum(ev.device?.physicalScreenHeight, 0, 20000) || undefined,
          pixelRatio: clampNum(ev.device?.pixelRatio, 0, 10) || undefined,
          colorDepth: clampNum(ev.device?.colorDepth, 0, 64) || undefined,
          cpuCores: clampNum(ev.device?.cpuCores, 0, 512) || undefined,
          deviceMemoryGb: clampNum(ev.device?.deviceMemoryGb, 0, 1024) || undefined,
          maxTouchPoints: clampNum(ev.device?.maxTouchPoints, 0, 64),
          colorScheme: safeStr(ev.device?.colorScheme, 20),
          language: safeStr(ev.device?.language, 40),
          timezone: safeStr(ev.device?.timezone, 80),
        },
        network: {
          type: safeStr(ev.network?.type, 30),
          effectiveType: safeStr(ev.network?.effectiveType, 20),
          downlinkMbps: clampNum(ev.network?.downlinkMbps, 0, 10000) || undefined,
          rttMs: clampNum(ev.network?.rttMs, 0, 60000) || undefined,
          saveData: typeof ev.network?.saveData === 'boolean' ? ev.network.saveData : undefined,
        },
        geo: {
          ip: clientCtx.geo.ip,
          country: clientCtx.geo.country,
          region: clientCtx.geo.region,
          city: clientCtx.geo.city,
          postalCode: clientCtx.geo.postalCode,
          latitude: clientCtx.geo.latitude,
          longitude: clientCtx.geo.longitude,
          ipTimezone: clientCtx.geo.ipTimezone,
          asn: clientCtx.geo.asn,
          isp: clientCtx.geo.isp,
          ipHash: clientCtx.geo.ipHash,
        },
        startedAt: now,
      };

      const updateOps: any = {
        $setOnInsert: setOnInsert,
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

      // Guard against concurrent upsert E11000 race on unique sessionId
      try {
        await VisitorSession.updateOne({ sessionId }, updateOps, { upsert: true });
      } catch (err: any) {
        if (err?.code === 11000) {
          const retryOps = { ...updateOps };
          delete retryOps.$setOnInsert;
          await VisitorSession.updateOne({ sessionId }, retryOps);
        } else {
          throw err;
        }
      }

      // Update per-page stats inside VisitorSession
      if (ev.eventType === 'page_view' || ev.eventType === 'page_engagement') {
        const pageUpdated = await VisitorSession.updateOne(
          { sessionId, 'pages.path': path },
          {
            $set: { 'pages.$.lastVisitedAt': now },
            ...(ev.eventType === 'page_view' ? { $inc: { 'pages.$.views': 1 } } : {}),
            ...(durationDelta > 0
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
                      title: safeStr(ev.title, 160),
                      views: ev.eventType === 'page_view' ? 1 : 0,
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
      uniqueVisitorsAgg,
      totalLeads,
      leadsByTypeAgg,
      dailyEvents,
      dailyLeads,
      topPagesAgg,
      leadsByPageAgg,
      leadsByServiceAgg,
      leadsBySourceAgg,
      sourcesAgg,
      devicesAgg,
      browsersAgg,
      geoAgg,
      socialClicksCount,
    ] = await Promise.all([
      VisitorSession.aggregate([
        { $match: sessionMatch },
        {
          $group: {
            _id: null,
            totalSessions: { $sum: 1 },
            sessionsWithLead: {
              $sum: { $cond: [{ $gt: [{ $size: '$convertedLeadIds' }, 0] }, 1, 0] },
            },
            totalPageViews: { $sum: '$pageCount' },
            avgDurationSec: { $avg: '$totalDurationSec' },
            avgScrollPct: { $avg: '$maxScrollDepthPct' },
            whatsapp: { $sum: '$microConversions.whatsapp' },
            phone: { $sum: '$microConversions.phone' },
            email: { $sum: '$microConversions.email' },
            brochure: { $sum: '$microConversions.brochure' },
            modalOpens: { $sum: '$microConversions.modalOpen' },
            formStarts: { $sum: '$microConversions.formStart' },
            search: { $sum: '$microConversions.search' },
          },
        },
      ]),
      // Scalable distinct visitor count (avoids MongoDB 16MB $addToSet limit)
      VisitorSession.aggregate([
        { $match: sessionMatch },
        { $group: { _id: '$visitorId' } },
        { $count: 'count' },
      ]),
      Lead.countDocuments(leadMatch),
      Lead.aggregate([
        { $match: leadMatch },
        { $group: { _id: '$leadType', count: { $sum: 1 } } },
      ]),
      AnalyticsEvent.aggregate([
        { $match: eventMatch },
        {
          $group: {
            _id: {
              date: {
                $dateToString: {
                  format: '%Y-%m-%d',
                  date: '$createdAt',
                  timezone: 'Asia/Kolkata',
                },
              },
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
            _id: {
              $dateToString: {
                format: '%Y-%m-%d',
                date: '$createdAt',
                timezone: 'Asia/Kolkata',
              },
            },
            count: { $sum: 1 },
          },
        },
      ]),
      VisitorSession.aggregate([
        { $match: sessionMatch },
        { $unwind: '$pages' },
        {
          $match: {
            'pages.path': { $not: /^\/(dashboard|admin)(\/|$)/i },
          },
        },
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
      Lead.aggregate([
        { $match: leadMatch },
        { $group: { _id: '$pagePath', count: { $sum: 1 } } },
      ]),
      Lead.aggregate([
        { $match: { ...leadMatch, serviceInterest: { $ne: '' } } },
        { $group: { _id: '$serviceInterest', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ]),
      Lead.aggregate([
        { $match: { ...leadMatch, formSource: { $ne: '' } } },
        { $group: { _id: '$formSource', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 10 },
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
        { $limit: 50 },
      ]),
      VisitorSession.aggregate([
        { $match: sessionMatch },
        { $group: { _id: '$device.type', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      VisitorSession.aggregate([
        { $match: sessionMatch },
        { $group: { _id: '$device.browser', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 8 },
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
      AnalyticsEvent.countDocuments({ ...eventMatch, eventType: 'social_click' }),
    ]);

    const ov = sessionOverview[0] || {
      totalSessions: 0,
      sessionsWithLead: 0,
      totalPageViews: 0,
      avgDurationSec: 0,
      avgScrollPct: 0,
      whatsapp: 0,
      phone: 0,
      email: 0,
      brochure: 0,
      modalOpens: 0,
      formStarts: 0,
      search: 0,
    };

    const uniqueVisitorsCount = uniqueVisitorsAgg[0]?.count || 0;
    const conversionRate =
      ov.totalSessions > 0
        ? Math.min(100, Number(((ov.sessionsWithLead / ov.totalSessions) * 100).toFixed(2)))
        : 0;

    const leadsByType: Record<string, number> = {
      contact: 0,
      brochure: 0,
      newsletter: 0,
      apply: 0,
    };
    leadsByTypeAgg.forEach((item: any) => {
      if (item._id) leadsByType[item._id] = item.count;
    });

    // Build daily series map & zero-fill missing days for 7d/30d/90d
    const dailyMap: Record<
      string,
      { date: string; pageViews: number; microConversions: number; leads: number }
    > = {};
    if (days > 0) {
      for (let i = days - 1; i >= 0; i--) {
        const d = formatDateIST(new Date(Date.now() - i * 24 * 60 * 60 * 1000));
        dailyMap[d] = { date: d, pageViews: 0, microConversions: 0, leads: 0 };
      }
    }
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

    // Re-aggregate normalized traffic sources & fold internal tetrahedron.in referrers into Direct
    const sourceMap = new Map<string, { source: string; sessions: number; conversions: number }>();
    for (const s of sourcesAgg) {
      let label = 'Direct';
      if (s._id?.utmSource) {
        label = `UTM: ${s._id.utmSource}`;
      } else if (s._id?.referrer) {
        try {
          const host = new URL(s._id.referrer).hostname.replace(/^www\./, '').toLowerCase();
          label = host.includes('tetrahedron.in') || host === 'localhost' ? 'Direct' : host;
        } catch {
          label = s._id.referrer;
        }
      }
      const existing = sourceMap.get(label);
      if (existing) {
        existing.sessions += s.sessions;
        existing.conversions += s.conversions;
      } else {
        sourceMap.set(label, {
          source: label,
          sessions: s.sessions,
          conversions: s.conversions,
        });
      }
    }
    const trafficSources = Array.from(sourceMap.values())
      .sort((a, b) => b.sessions - a.sessions)
      .slice(0, 12);

    const leadsByPageMap = new Map<string, number>();
    leadsByPageAgg.forEach((item: any) => {
      if (item._id) leadsByPageMap.set(item._id, item.count);
    });

    return NextResponse.json({
      success: true,
      data: {
        overview: {
          uniqueVisitors: uniqueVisitorsCount,
          totalSessions: ov.totalSessions,
          sessionsWithLead: ov.sessionsWithLead,
          totalPageViews: ov.totalPageViews,
          avgDurationSec: Math.round(ov.avgDurationSec || 0),
          avgScrollPct: Math.round(ov.avgScrollPct || 0),
          totalLeads,
          leadsByType,
          conversionRate,
        },
        dailySeries,
        topPages: topPagesAgg.map((p: any) => {
          const pageLeads = leadsByPageMap.get(p._id) || 0;
          return {
            path: p._id,
            views: p.views,
            sessions: p.sessions,
            avgDurationSec: Math.round(p.avgDurationSec || 0),
            avgScrollPct: Math.round(p.avgScrollPct || 0),
            leads: pageLeads,
            convRate:
              p.sessions > 0
                ? Math.min(100, Number(((pageLeads / p.sessions) * 100).toFixed(1)))
                : 0,
          };
        }),
        leadsByService: leadsByServiceAgg.map((x: any) => ({ name: x._id, count: x.count })),
        leadsBySource: leadsBySourceAgg.map((x: any) => ({ name: x._id, count: x.count })),
        trafficSources,
        devices: devicesAgg.map((d: any) => ({
          type: d._id || 'unknown',
          count: d.count,
        })),
        browsers: browsersAgg.map((b: any) => ({
          name: b._id || 'Unknown',
          count: b.count,
        })),
        geography: geoAgg.map((g: any) => ({
          country: g._id?.country || 'Unknown',
          city: g._id?.city || '',
          count: g.count,
        })),
        // Read from VisitorSession so 180-day AnalyticsEvent TTL never drops All Time totals
        microConversions: {
          whatsapp: ov.whatsapp || 0,
          phone: ov.phone || 0,
          email: ov.email || 0,
          brochure: ov.brochure || 0,
          search: ov.search || 0,
          social: socialClicksCount || 0,
        },
        formFunnel: {
          sessions: ov.totalSessions,
          modalOpens: ov.modalOpens || 0,
          formStarts: ov.formStarts || 0,
          formSubmits: totalLeads,
          sessionsWithLead: ov.sessionsWithLead || 0,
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
