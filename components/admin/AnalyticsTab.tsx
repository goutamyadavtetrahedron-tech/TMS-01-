'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Users,
  Eye,
  Clock,
  TrendingUp,
  RefreshCw,
  MessageCircle,
  Phone,
  Mail,
  FileText,
  Search,
  Share2,
  Monitor,
  Globe,
} from 'lucide-react';

interface AnalyticsTabProps {
  showToast: (type: 'success' | 'error' | 'info', message: string) => void;
  onUnauthorized?: () => void;
}

export default function AnalyticsTab({ showToast, onUnauthorized }: AnalyticsTabProps) {
  const [range, setRange] = useState<'7d' | '30d' | '90d' | 'all'>('30d');
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  const showToastRef = useRef(showToast);
  const onUnauthorizedRef = useRef(onUnauthorized);
  useEffect(() => {
    showToastRef.current = showToast;
    onUnauthorizedRef.current = onUnauthorized;
  }, [showToast, onUnauthorized]);

  const fetchAnalytics = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/analytics?range=${range}`);
      if (res.status === 401) {
        onUnauthorizedRef.current?.();
        return;
      }
      const json = await res.json();
      if (json.success) {
        setData(json.data);
      } else {
        showToastRef.current('error', json.error || 'Failed to load analytics');
      }
    } catch {
      showToastRef.current('error', 'Failed to load analytics');
    } finally {
      setLoading(false);
    }
  }, [range]);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  const ov = data?.overview || {
    uniqueVisitors: 0,
    totalSessions: 0,
    totalPageViews: 0,
    avgDurationSec: 0,
    avgScrollPct: 0,
    totalLeads: 0,
    conversionRate: 0,
  };

  const dailySeries: any[] = data?.dailySeries || [];
  const maxViews = Math.max(1, ...dailySeries.map((d) => d.pageViews || 0));
  const maxLeads = Math.max(1, ...dailySeries.map((d) => d.leads || 0));

  const funnel = data?.formFunnel || {
    sessions: 0,
    modalOpens: 0,
    formStarts: 0,
    formSubmits: 0,
  };
  const funnelMax = Math.max(1, funnel.sessions);

  const mc = data?.microConversions || {
    whatsapp: 0,
    phone: 0,
    email: 0,
    brochure: 0,
    search: 0,
    social: 0,
  };

  return (
    <div>
      {/* Title Row */}
      <div className="adm-title-row">
        <div>
          <h1 className="adm-title-heading">Website Analytics &amp; Conversions</h1>
          <p className="adm-title-subtext">
            Visitor sessions, page engagement, traffic sources, click intents, and form conversion funnel
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="adm-filter-tabs">
            {[
              { id: '7d', label: '7 Days' },
              { id: '30d', label: '30 Days' },
              { id: '90d', label: '90 Days' },
              { id: 'all', label: 'All Time' },
            ].map((r) => (
              <button
                key={r.id}
                onClick={() => setRange(r.id as any)}
                className={`adm-filter-tab ${range === r.id ? 'active' : ''}`}
              >
                {r.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={fetchAnalytics}
            className="adm-nav-site-btn"
            style={{ cursor: 'pointer' }}
          >
            <RefreshCw size={14} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="adm-kpi-grid">
        <div className="adm-kpi-card">
          <div className="adm-kpi-icon" style={{ background: '#eff6ff', color: '#2563eb' }}>
            <Users size={20} />
          </div>
          <div>
            <span className="adm-kpi-val">{loading ? '—' : ov.uniqueVisitors.toLocaleString()}</span>
            <span className="adm-kpi-name">Unique Visitors ({ov.totalSessions} sessions)</span>
          </div>
        </div>

        <div className="adm-kpi-card">
          <div className="adm-kpi-icon" style={{ background: '#faf5ff', color: '#9333ea' }}>
            <Eye size={20} />
          </div>
          <div>
            <span className="adm-kpi-val">{loading ? '—' : ov.totalPageViews.toLocaleString()}</span>
            <span className="adm-kpi-name">Total Page Views</span>
          </div>
        </div>

        <div className="adm-kpi-card">
          <div className="adm-kpi-icon" style={{ background: '#fef3c7', color: '#d97706' }}>
            <Clock size={20} />
          </div>
          <div>
            <span className="adm-kpi-val">{loading ? '—' : `${ov.avgDurationSec}s`}</span>
            <span className="adm-kpi-name">Avg Time · {ov.avgScrollPct}% Avg Scroll</span>
          </div>
        </div>

        <div className="adm-kpi-card">
          <div className="adm-kpi-icon" style={{ background: '#f0fdf4', color: '#16a34a' }}>
            <TrendingUp size={20} />
          </div>
          <div>
            <span className="adm-kpi-val">{loading ? '—' : `${ov.conversionRate}%`}</span>
            <span className="adm-kpi-name">Lead Conversion ({ov.totalLeads} leads)</span>
          </div>
        </div>
      </div>

      {/* Daily Trend SVG Chart + Conversion Funnel */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 16, marginBottom: 20 }}>
        {/* Daily Trend Chart */}
        <div className="adm-table-panel" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <strong style={{ fontSize: 14.5, color: '#0f172a' }}>Daily Traffic &amp; Leads</strong>
            <div style={{ display: 'flex', gap: 12, fontSize: 11.5, color: '#64748b' }}>
              <span><span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 2, background: '#2563eb', marginRight: 4 }} />Page Views</span>
              <span><span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 2, background: '#16a34a', marginRight: 4 }} />Leads</span>
            </div>
          </div>

          {dailySeries.length === 0 ? (
            <div style={{ padding: 40, textAlign: 'center', color: '#94a3b8', fontSize: 13 }}>
              No traffic data recorded for this period yet.
            </div>
          ) : (
            <div style={{ width: '100%', overflowX: 'auto' }}>
              <svg viewBox="0 0 600 180" style={{ width: '100%', height: 180, display: 'block' }}>
                {dailySeries.map((d, i) => {
                  const slotWidth = 540 / dailySeries.length;
                  const barWidth = Math.min(26, Math.max(3, Math.floor(slotWidth / 2) - 2));
                  const groupWidth = barWidth * 2 + 2;
                  const x = 30 + i * slotWidth + (slotWidth - groupWidth) / 2;
                  const hViews = d.pageViews > 0 ? Math.max(3, Math.round((d.pageViews / maxViews) * 130)) : 0;
                  const hLeads = d.leads > 0 ? Math.max(3, Math.round((d.leads / maxLeads) * 130)) : 0;
                  return (
                    <g key={d.date}>
                      <title>{`${d.date}: ${d.pageViews} views, ${d.leads} leads, ${d.microConversions || 0} click intents`}</title>
                      {hViews > 0 && (
                        <rect
                          x={x}
                          y={150 - hViews}
                          width={barWidth}
                          height={hViews}
                          rx={2}
                          fill="#3b82f6"
                          opacity={0.9}
                        />
                      )}
                      {hLeads > 0 && (
                        <rect
                          x={x + barWidth + 2}
                          y={150 - hLeads}
                          width={barWidth}
                          height={hLeads}
                          rx={2}
                          fill="#16a34a"
                        />
                      )}
                    </g>
                  );
                })}
                <line x1="24" y1="150" x2="580" y2="150" stroke="#e2e8f0" strokeWidth="1" />
                {dailySeries.length === 1 ? (
                  <text x="300" y="168" textAnchor="middle" fontSize="10" fill="#64748b">
                    {dailySeries[0]?.date}
                  </text>
                ) : (
                  <>
                    <text x="30" y="168" fontSize="10" fill="#64748b">{dailySeries[0]?.date}</text>
                    <text x="570" y="168" textAnchor="end" fontSize="10" fill="#64748b">
                      {dailySeries[dailySeries.length - 1]?.date}
                    </text>
                  </>
                )}
              </svg>
            </div>
          )}
        </div>

        {/* Form Funnel & Micro-Conversions */}
        <div className="adm-table-panel" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <strong style={{ fontSize: 14.5, color: '#0f172a', display: 'block', marginBottom: 12 }}>
              Lead Conversion Funnel
            </strong>
            {[
              { label: 'Total Sessions', val: funnel.sessions, color: '#3b82f6' },
              { label: 'CTA / Modal Opens', val: funnel.modalOpens, color: '#6366f1' },
              { label: 'Form Starts', val: funnel.formStarts, color: '#f59e0b' },
              { label: 'Submitted Leads', val: funnel.formSubmits, color: '#16a34a' },
            ].map((step) => {
              const pct = Math.min(100, Math.round((step.val / funnelMax) * 100));
              return (
                <div key={step.label} style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 3 }}>
                    <span style={{ color: '#334155', fontWeight: 500 }}>{step.label}</span>
                    <span style={{ color: '#0f172a', fontWeight: 700 }}>{step.val} ({pct}%)</span>
                  </div>
                  <div style={{ height: 8, background: '#f1f5f9', borderRadius: 9999, overflow: 'hidden' }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: step.color, borderRadius: 9999 }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: 12 }}>
            <strong style={{ fontSize: 13, color: '#0f172a', display: 'block', marginBottom: 10 }}>
              Micro-Conversions (Click Intents)
            </strong>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {[
                { icon: <MessageCircle size={14} color="#16a34a" />, label: 'WhatsApp', val: mc.whatsapp },
                { icon: <Phone size={14} color="#2563eb" />, label: 'Phone', val: mc.phone },
                { icon: <Mail size={14} color="#ea580c" />, label: 'Email', val: mc.email },
                { icon: <FileText size={14} color="#9333ea" />, label: 'Brochures', val: mc.brochure },
                { icon: <Search size={14} color="#0284c7" />, label: 'Searches', val: mc.search },
                { icon: <Share2 size={14} color="#475569" />, label: 'Social', val: mc.social },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    padding: '8px 10px',
                    borderRadius: 8,
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  {item.icon}
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#0f172a', lineHeight: 1.1 }}>{item.val}</div>
                    <div style={{ fontSize: 10.5, color: '#64748b' }}>{item.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Top Pages + Traffic Sources & Devices/Geo */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 16 }}>
        {/* Top Pages */}
        <div className="adm-table-panel" style={{ padding: 20 }}>
          <strong style={{ fontSize: 14.5, color: '#0f172a', display: 'block', marginBottom: 12 }}>
            Top Pages by Views
          </strong>
          <div className="adm-table-responsive">
            <table className="adm-data-table">
              <thead>
                <tr>
                  <th>Page Path</th>
                  <th>Views</th>
                  <th>Avg Time</th>
                  <th>Avg Scroll</th>
                </tr>
              </thead>
              <tbody>
                {(data?.topPages || []).length === 0 ? (
                  <tr><td colSpan={4} className="adm-empty-cell">No page data yet.</td></tr>
                ) : (
                  (data?.topPages || []).map((p: any) => (
                    <tr key={p.path} className="adm-table-data-row">
                      <td><code style={{ fontSize: 12 }}>{p.path}</code></td>
                      <td><strong>{p.views}</strong></td>
                      <td>{p.avgDurationSec}s</td>
                      <td>{p.avgScrollPct}%</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Traffic Sources, Devices & Geo */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="adm-table-panel" style={{ padding: 20 }}>
            <strong style={{ fontSize: 14.5, color: '#0f172a', display: 'block', marginBottom: 12 }}>
              Traffic Sources &amp; UTMs
            </strong>
            {(data?.trafficSources || []).length === 0 ? (
              <div style={{ color: '#94a3b8', fontSize: 13 }}>No traffic sources yet.</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {(data?.trafficSources || []).map((s: any, idx: number) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, padding: '6px 10px', background: '#f8fafc', borderRadius: 6 }}>
                    <span style={{ fontWeight: 500, color: '#0f172a' }}>{s.source}</span>
                    <span style={{ color: '#475569' }}>
                      <strong>{s.sessions}</strong> sessions · <strong style={{ color: '#16a34a' }}>{s.conversions}</strong> leads
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="adm-table-panel" style={{ padding: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                <Monitor size={14} color="#2563eb" />
                <strong style={{ fontSize: 13, color: '#0f172a' }}>Devices</strong>
              </div>
              {(data?.devices || []).map((d: any) => (
                <div key={d.type} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, padding: '3px 0', textTransform: 'capitalize' }}>
                  <span>{d.type}</span>
                  <strong>{d.count}</strong>
                </div>
              ))}
            </div>

            <div className="adm-table-panel" style={{ padding: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                <Globe size={14} color="#2563eb" />
                <strong style={{ fontSize: 13, color: '#0f172a' }}>Top Locations</strong>
              </div>
              {(data?.geography || []).length === 0 ? (
                <div style={{ fontSize: 12, color: '#94a3b8' }}>No geo data</div>
              ) : (
                (data?.geography || []).slice(0, 5).map((g: any, i: number) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, padding: '3px 0' }}>
                    <span>{[g.city, g.country].filter(Boolean).join(', ')}</span>
                    <strong>{g.count}</strong>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
