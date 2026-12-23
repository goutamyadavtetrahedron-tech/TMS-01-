'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Mail,
  Phone,
  Building2,
  MapPin,
  Globe,
  Monitor,
  Clock,
  Send,
  Trash2,
  ExternalLink,
  AlertCircle,
  Loader2,
  MessageSquare,
  History,
  Navigation,
  CheckCircle2,
  Layers,
  Copy,
  Check,
  Wifi,
  Cpu,
  ShieldAlert,
  Tag,
} from 'lucide-react';

interface LeadDetailDrawerProps {
  leadId: string | null;
  onClose: () => void;
  onUpdated: () => void;
  onDeleted: (id: string) => void;
  onUnauthorized?: () => void;
  showToast: (type: 'success' | 'error' | 'info', message: string) => void;
}

const STATUS_OPTIONS = ['New', 'Contacted', 'Qualified', 'Converted', 'Lost'];
const PRIORITY_OPTIONS = ['low', 'medium', 'high'];

const CARD_STYLE: React.CSSProperties = {
  border: '1px solid #e2e8f0',
  borderRadius: 12,
  padding: 15,
  background: '#ffffff',
};

const SECTION_HEADER_STYLE: React.CSSProperties = {
  fontSize: 12.5,
  fontWeight: 700,
  color: '#0f172a',
  marginBottom: 10,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 6,
};

const SPEC_LABEL_STYLE: React.CSSProperties = {
  fontSize: 10.5,
  fontWeight: 600,
  color: '#64748b',
  textTransform: 'uppercase',
  letterSpacing: 0.3,
  marginBottom: 2,
};

const SPEC_VALUE_STYLE: React.CSSProperties = {
  fontSize: 12.5,
  fontWeight: 500,
  color: '#0f172a',
  wordBreak: 'break-word',
};

const SPEC_TILE_STYLE: React.CSSProperties = {
  background: '#f8fafc',
  border: '1px solid #f1f5f9',
  borderRadius: 8,
  padding: '8px 10px',
};

function formatDuration(sec?: number): string {
  const s = Math.round(sec || 0);
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return rem > 0 ? `${m}m ${rem}s` : `${m}m`;
}

export default function LeadDetailDrawer({
  leadId,
  onClose,
  onUpdated,
  onDeleted,
  onUnauthorized,
  showToast,
}: LeadDetailDrawerProps) {
  const [loading, setLoading] = useState(false);
  const [lead, setLead] = useState<any>(null);
  const [relatedLeads, setRelatedLeads] = useState<any[]>([]);
  const [visitorSessions, setVisitorSessions] = useState<any[]>([]);
  const [noteText, setNoteText] = useState('');
  const [saving, setSaving] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const showToastRef = useRef(showToast);
  const onUnauthorizedRef = useRef(onUnauthorized);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    showToastRef.current = showToast;
    onUnauthorizedRef.current = onUnauthorized;
    onCloseRef.current = onClose;
  }, [showToast, onUnauthorized, onClose]);

  useEffect(() => {
    if (!leadId) {
      setLead(null);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [leadId]);

  useEffect(() => {
    if (!leadId) {
      setLead(null);
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetch(`/api/leads/${leadId}`)
      .then(async (r) => {
        if (r.status === 401) {
          onUnauthorizedRef.current?.();
          return null;
        }
        return r.json();
      })
      .then((res) => {
        if (cancelled || !res) return;
        if (res.success) {
          setLead(res.data);
          setRelatedLeads(res.relatedLeads || []);
          setVisitorSessions(res.visitorSessions || []);
        } else {
          showToastRef.current('error', res.error || 'Failed to load lead details');
        }
      })
      .catch(() => {
        if (!cancelled) showToastRef.current('error', 'Failed to load lead details');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [leadId]);

  if (!leadId) return null;

  const handleCopy = (key: string, value: string) => {
    if (!value) return;
    navigator.clipboard?.writeText(value).then(() => {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    });
  };

  const handlePatch = async (payload: Record<string, any>, successMsg: string) => {
    if (!lead) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/leads/${lead._id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.status === 401) {
        onUnauthorizedRef.current?.();
        return;
      }
      const json = await res.json();
      if (json.success) {
        setLead(json.data);
        showToastRef.current('success', successMsg);
        onUpdated();
      } else {
        showToastRef.current('error', json.error || 'Update failed');
      }
    } catch {
      showToastRef.current('error', 'Network error while updating');
    } finally {
      setSaving(false);
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = noteText.trim();
    if (!text) return;
    await handlePatch({ note: text }, 'Note added');
    setNoteText('');
  };

  const handleDelete = async () => {
    if (!lead) return;
    if (!window.confirm('Delete this lead permanently?')) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/leads/${lead._id}`, { method: 'DELETE' });
      if (res.status === 401) {
        onUnauthorizedRef.current?.();
        return;
      }
      const json = await res.json();
      if (json.success) {
        showToastRef.current('success', 'Lead deleted');
        onDeleted(lead._id);
        onClose();
      } else {
        showToastRef.current('error', json.error || 'Delete failed');
      }
    } catch {
      showToastRef.current('error', 'Failed to delete lead');
    } finally {
      setSaving(false);
    }
  };

  const cleanWa = (lead?.mobile || '').replace(/\D/g, '');
  const waNumber = cleanWa.length === 10 ? `91${cleanWa}` : cleanWa;

  const displayIp = lead?.geo?.ip || lead?.geo?.ipMasked || '';
  const hasCoords =
    typeof lead?.geo?.latitude === 'number' &&
    typeof lead?.geo?.longitude === 'number';
  const mapsUrl = hasCoords
    ? `https://www.google.com/maps?q=${lead.geo.latitude},${lead.geo.longitude}`
    : '';
  const locationText = [
    lead?.geo?.city,
    lead?.geo?.region,
    lead?.geo?.country,
    lead?.geo?.postalCode ? `(${lead.geo.postalCode})` : '',
  ]
    .filter(Boolean)
    .join(', ');

  const ipTz = lead?.geo?.ipTimezone || '';
  const devTz = lead?.device?.timezone || '';
  const tzMismatch = Boolean(ipTz && devTz && ipTz.toLowerCase() !== devTz.toLowerCase());

  const hasUtmOrClicks = Boolean(
    lead?.utm?.source ||
      lead?.utm?.medium ||
      lead?.utm?.campaign ||
      lead?.utm?.term ||
      lead?.utm?.content ||
      lead?.utm?.gclid ||
      lead?.utm?.fbclid
  );

  const hasNetwork = Boolean(
    lead?.network?.type ||
      lead?.network?.effectiveType ||
      lead?.network?.downlinkMbps ||
      lead?.network?.rttMs
  );

  const initial = (lead?.name || lead?.email || '?').charAt(0).toUpperCase();

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 23, 42, 0.5)',
        backdropFilter: 'blur(3px)',
        zIndex: 1050,
        display: 'flex',
        justifyContent: 'flex-end',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '620px',
          height: '100vh',
          background: '#f8fafc',
          boxShadow: '-12px 0 36px rgba(15, 23, 42, 0.18)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '18px 22px',
            borderBottom: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: '#ffffff',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: 'linear-gradient(135deg, #0f172a, #1e3a8a)',
                color: '#ffffff',
                fontSize: 16,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {loading ? '·' : initial}
            </div>
            <div style={{ minWidth: 0 }}>
              <h3
                style={{
                  margin: 0,
                  fontSize: 17,
                  fontWeight: 700,
                  color: '#0f172a',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {loading ? 'Loading...' : lead?.name || lead?.email || 'Lead Details'}
              </h3>
              {lead && (
                <div style={{ fontSize: 12, color: '#64748b', marginTop: 2, display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 600, color: '#1d4ed8', background: '#eff6ff', padding: '1px 6px', borderRadius: 4, fontSize: 10.5, textTransform: 'uppercase' }}>
                    {lead.leadType}
                  </span>
                  <span>{lead.formSource || lead.serviceInterest || 'Website'}</span>
                  {lead.isRepeatLead && (
                    <span
                      style={{
                        padding: '1px 6px',
                        borderRadius: 4,
                        background: '#fef3c7',
                        color: '#b45309',
                        fontWeight: 600,
                        fontSize: 10.5,
                      }}
                    >
                      Repeat ({lead.previousLeadCount} prior)
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
            {lead && (
              <button
                type="button"
                onClick={handleDelete}
                disabled={saving}
                title="Delete lead"
                style={{
                  padding: '7px 10px',
                  borderRadius: 8,
                  border: '1px solid #fecaca',
                  background: '#fef2f2',
                  color: '#dc2626',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <Trash2 size={14} />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close drawer"
              style={{
                padding: '7px 10px',
                borderRadius: 8,
                border: '1px solid #e2e8f0',
                background: '#fff',
                color: '#475569',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {loading ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 60, color: '#64748b', gap: 8 }}>
              <Loader2 size={20} className="adm-spin" />
              <span>Loading lead intelligence...</span>
            </div>
          ) : !lead ? (
            <div style={{ textAlign: 'center', padding: 40, color: '#64748b' }}>
              <AlertCircle size={28} style={{ margin: '0 auto 8px' }} />
              Lead not found.
            </div>
          ) : (
            <>
              {/* Quick Contact Actions */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {lead.email && (
                  <div style={{ display: 'inline-flex', alignItems: 'center', background: '#eff6ff', borderRadius: 8, border: '1px solid #dbeafe', overflow: 'hidden' }}>
                    <a
                      href={`mailto:${lead.email}`}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 10px', color: '#1d4ed8', fontSize: 12.5, fontWeight: 600, textDecoration: 'none' }}
                    >
                      <Mail size={13} />
                      <span>{lead.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', lead.email)}
                      title="Copy email"
                      style={{ background: 'transparent', border: 'none', borderLeft: '1px solid #dbeafe', padding: '7px 8px', color: '#1d4ed8', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                    >
                      {copiedKey === 'email' ? <Check size={12} /> : <Copy size={12} />}
                    </button>
                  </div>
                )}
                {lead.mobile && (
                  <div style={{ display: 'inline-flex', alignItems: 'center', background: '#f0fdf4', borderRadius: 8, border: '1px solid #bbf7d0', overflow: 'hidden' }}>
                    <a
                      href={`tel:${lead.mobile}`}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 10px', color: '#15803d', fontSize: 12.5, fontWeight: 600, textDecoration: 'none' }}
                    >
                      <Phone size={13} />
                      <span>{lead.mobile}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('mobile', lead.mobile)}
                      title="Copy phone"
                      style={{ background: 'transparent', border: 'none', borderLeft: '1px solid #bbf7d0', padding: '7px 8px', color: '#15803d', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                    >
                      {copiedKey === 'mobile' ? <Check size={12} /> : <Copy size={12} />}
                    </button>
                  </div>
                )}
                {waNumber.length >= 10 && (
                  <a
                    href={`https://wa.me/${waNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '7px 12px',
                      borderRadius: 8,
                      background: '#dcfce7',
                      border: '1px solid #86efac',
                      color: '#166534',
                      fontSize: 12.5,
                      fontWeight: 600,
                      textDecoration: 'none',
                    }}
                  >
                    <ExternalLink size={13} />
                    <span>WhatsApp</span>
                  </a>
                )}
              </div>

              {/* Pipeline Status & Priority */}
              <div style={{ ...CARD_STYLE, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={SPEC_LABEL_STYLE}>Pipeline Status</label>
                  <select
                    value={lead.status}
                    disabled={saving}
                    onChange={(e) => handlePatch({ status: e.target.value }, `Status changed to ${e.target.value}`)}
                    style={{
                      width: '100%',
                      padding: '7px 10px',
                      borderRadius: 8,
                      border: '1px solid #cbd5e1',
                      fontSize: 13,
                      fontWeight: 600,
                      background: '#fff',
                      marginTop: 3,
                    }}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={SPEC_LABEL_STYLE}>Priority</label>
                  <select
                    value={lead.priority || 'medium'}
                    disabled={saving}
                    onChange={(e) => handlePatch({ priority: e.target.value }, `Priority set to ${e.target.value}`)}
                    style={{
                      width: '100%',
                      padding: '7px 10px',
                      borderRadius: 8,
                      border: '1px solid #cbd5e1',
                      fontSize: 13,
                      fontWeight: 600,
                      background: '#fff',
                      textTransform: 'capitalize',
                      marginTop: 3,
                    }}
                  >
                    {PRIORITY_OPTIONS.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Submission Content */}
              <div style={CARD_STYLE}>
                <div style={SECTION_HEADER_STYLE}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Building2 size={14} color="#2563eb" />
                    <span>Submission Details</span>
                  </span>
                  <span style={{ fontSize: 11, fontWeight: 500, color: '#64748b' }}>
                    {new Date(lead.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
                  </span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: (lead.requirements || lead.coverLetter) ? 10 : 0 }}>
                  {lead.company && (
                    <div style={SPEC_TILE_STYLE}>
                      <div style={SPEC_LABEL_STYLE}>Company</div>
                      <div style={SPEC_VALUE_STYLE}>{lead.company}</div>
                    </div>
                  )}
                  {lead.designation && (
                    <div style={SPEC_TILE_STYLE}>
                      <div style={SPEC_LABEL_STYLE}>Designation</div>
                      <div style={SPEC_VALUE_STYLE}>{lead.designation}</div>
                    </div>
                  )}
                  {lead.role && (
                    <div style={SPEC_TILE_STYLE}>
                      <div style={SPEC_LABEL_STYLE}>Applied Role</div>
                      <div style={SPEC_VALUE_STYLE}>{lead.role}</div>
                    </div>
                  )}
                  {lead.brochureName && (
                    <div style={SPEC_TILE_STYLE}>
                      <div style={SPEC_LABEL_STYLE}>Brochure</div>
                      <div style={SPEC_VALUE_STYLE}>{lead.brochureName}</div>
                    </div>
                  )}
                  {lead.serviceInterest && (
                    <div style={SPEC_TILE_STYLE}>
                      <div style={SPEC_LABEL_STYLE}>Service Interest</div>
                      <div style={SPEC_VALUE_STYLE}>{lead.serviceInterest}</div>
                    </div>
                  )}
                  {lead.linkedin && /^https?:\/\//i.test(lead.linkedin) && (
                    <div style={SPEC_TILE_STYLE}>
                      <div style={SPEC_LABEL_STYLE}>LinkedIn</div>
                      <a href={lead.linkedin} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12.5, fontWeight: 600, color: '#2563eb', textDecoration: 'none' }}>
                        View Profile ↗
                      </a>
                    </div>
                  )}
                </div>
                {(lead.requirements || lead.coverLetter) && (
                  <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', padding: '10px 12px', borderRadius: 8, fontSize: 13, color: '#1e293b', whiteSpace: 'pre-wrap', lineHeight: 1.55 }}>
                    {lead.requirements || lead.coverLetter}
                  </div>
                )}

                {/* Compact Email Delivery Footer */}
                <div
                  style={{
                    marginTop: 10,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 11.5,
                    fontWeight: 500,
                    color:
                      lead.leadType === 'newsletter'
                        ? '#64748b'
                        : lead.emailSent
                        ? '#15803d'
                        : '#b91c1c',
                  }}
                >
                  {lead.leadType === 'newsletter' ? (
                    <>
                      <CheckCircle2 size={13} />
                      <span>Stored in DB only (no email alert for newsletters)</span>
                    </>
                  ) : lead.emailSent ? (
                    <>
                      <CheckCircle2 size={13} />
                      <span>Notification email delivered</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle size={13} />
                      <span>Email failed{lead.emailError ? `: ${lead.emailError}` : ''}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Location & Network Intelligence */}
              <div style={CARD_STYLE}>
                <div style={SECTION_HEADER_STYLE}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <MapPin size={14} color="#2563eb" />
                    <span>Location &amp; Network Intelligence</span>
                  </span>
                  {mapsUrl && (
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        fontSize: 11.5,
                        fontWeight: 600,
                        color: '#2563eb',
                        background: '#eff6ff',
                        padding: '3px 8px',
                        borderRadius: 6,
                        textDecoration: 'none',
                      }}
                    >
                      <span>Open Map</span>
                      <ExternalLink size={10} />
                    </a>
                  )}
                </div>

                {tzMismatch && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 7,
                      padding: '7px 10px',
                      borderRadius: 8,
                      background: '#fffbeb',
                      border: '1px solid #fde68a',
                      color: '#92400e',
                      fontSize: 11.5,
                      fontWeight: 500,
                      marginBottom: 10,
                    }}
                  >
                    <ShieldAlert size={13} style={{ flexShrink: 0 }} />
                    <span>
                      Timezone mismatch: IP shows <strong>{ipTz}</strong>, device reports <strong>{devTz}</strong> (possible VPN/proxy).
                    </span>
                  </div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <div style={SPEC_TILE_STYLE}>
                    <div style={SPEC_LABEL_STYLE}>IP Address</div>
                    <div style={{ ...SPEC_VALUE_STYLE, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                      <code style={{ fontSize: 12 }}>{displayIp || '—'}</code>
                      {displayIp && (
                        <button
                          type="button"
                          onClick={() => handleCopy('ip', displayIp)}
                          title="Copy IP"
                          style={{ background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer', padding: 2, display: 'flex' }}
                        >
                          {copiedKey === 'ip' ? <Check size={12} color="#16a34a" /> : <Copy size={12} />}
                        </button>
                      )}
                    </div>
                  </div>

                  <div style={SPEC_TILE_STYLE}>
                    <div style={SPEC_LABEL_STYLE}>Approx. Location</div>
                    <div style={SPEC_VALUE_STYLE}>{locationText || '—'}</div>
                  </div>

                  {(lead.geo?.isp || lead.geo?.org || lead.geo?.asn) && (
                    <div style={{ ...SPEC_TILE_STYLE, gridColumn: '1 / -1' }}>
                      <div style={SPEC_LABEL_STYLE}>ISP / Organization / ASN</div>
                      <div style={SPEC_VALUE_STYLE}>
                        {lead.geo.isp || lead.geo.org || '—'}
                        {lead.geo.asn && !String(lead.geo.isp || '').includes(lead.geo.asn) && (
                          <span style={{ marginLeft: 6, fontSize: 11, color: '#64748b', fontWeight: 600 }}>
                            ({lead.geo.asn})
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {hasCoords && (
                    <div style={SPEC_TILE_STYLE}>
                      <div style={SPEC_LABEL_STYLE}>Coordinates</div>
                      <div style={SPEC_VALUE_STYLE}>
                        <code style={{ fontSize: 11.5 }}>
                          {lead.geo.latitude.toFixed(4)}, {lead.geo.longitude.toFixed(4)}
                        </code>
                      </div>
                    </div>
                  )}

                  <div style={SPEC_TILE_STYLE}>
                    <div style={SPEC_LABEL_STYLE}>Timezone</div>
                    <div style={SPEC_VALUE_STYLE}>
                      {devTz || ipTz || '—'}
                      {typeof lead.device?.timezoneOffsetMin === 'number' && (
                        <span style={{ marginLeft: 5, fontSize: 11, color: '#64748b' }}>
                          (UTC{lead.device.timezoneOffsetMin <= 0 ? '+' : '-'}
                          {Math.floor(Math.abs(lead.device.timezoneOffsetMin) / 60)}
                          {Math.abs(lead.device.timezoneOffsetMin) % 60
                            ? `:${String(Math.abs(lead.device.timezoneOffsetMin) % 60).padStart(2, '0')}`
                            : ''})
                        </span>
                      )}
                    </div>
                  </div>

                  {hasNetwork && (
                    <div style={{ ...SPEC_TILE_STYLE, gridColumn: '1 / -1', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Wifi size={13} color="#2563eb" />
                        <div>
                          <div style={SPEC_LABEL_STYLE}>Connection</div>
                          <div style={SPEC_VALUE_STYLE} >
                            {[
                              lead.network.type ? lead.network.type.toUpperCase() : '',
                              lead.network.effectiveType ? lead.network.effectiveType.toUpperCase() : '',
                            ]
                              .filter(Boolean)
                              .join(' · ') || 'Unknown'}
                          </div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 10, fontSize: 11.5, color: '#475569' }}>
                        {lead.network.downlinkMbps ? <span><strong>{lead.network.downlinkMbps}</strong> Mbps</span> : null}
                        {lead.network.rttMs ? <span><strong>{lead.network.rttMs}</strong> ms RTT</span> : null}
                        {lead.network.saveData && <span style={{ color: '#b45309', fontWeight: 600 }}>Data Saver</span>}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Device & Hardware Profile */}
              <div style={CARD_STYLE}>
                <div style={SECTION_HEADER_STYLE}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Cpu size={14} color="#2563eb" />
                    <span>Device &amp; Hardware Profile</span>
                  </span>
                  <span style={{ fontSize: 11, color: '#64748b', textTransform: 'capitalize' }}>
                    {lead.device?.type || 'unknown'}
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <div style={SPEC_TILE_STYLE}>
                    <div style={SPEC_LABEL_STYLE}>OS / Platform</div>
                    <div style={SPEC_VALUE_STYLE}>
                      {[lead.device?.os, lead.device?.osVersion].filter(Boolean).join(' ') || 'Unknown'}
                      {lead.device?.architecture && (
                        <span style={{ marginLeft: 5, fontSize: 11, color: '#64748b' }}>({lead.device.architecture})</span>
                      )}
                    </div>
                  </div>

                  <div style={SPEC_TILE_STYLE}>
                    <div style={SPEC_LABEL_STYLE}>Browser</div>
                    <div style={SPEC_VALUE_STYLE}>
                      {[lead.device?.browser, lead.device?.browserVersion].filter(Boolean).join(' ') || 'Unknown'}
                    </div>
                  </div>

                  {lead.device?.model && (
                    <div style={{ ...SPEC_TILE_STYLE, gridColumn: '1 / -1' }}>
                      <div style={SPEC_LABEL_STYLE}>Device Model</div>
                      <div style={SPEC_VALUE_STYLE}>{lead.device.model}</div>
                    </div>
                  )}

                  <div style={SPEC_TILE_STYLE}>
                    <div style={SPEC_LABEL_STYLE}>Viewport</div>
                    <div style={SPEC_VALUE_STYLE}>
                      {lead.device?.screenWidth ? `${lead.device.screenWidth} × ${lead.device.screenHeight}` : '—'}
                    </div>
                  </div>

                  <div style={SPEC_TILE_STYLE}>
                    <div style={SPEC_LABEL_STYLE}>Display / Screen</div>
                    <div style={SPEC_VALUE_STYLE}>
                      {lead.device?.physicalScreenWidth
                        ? `${lead.device.physicalScreenWidth} × ${lead.device.physicalScreenHeight}`
                        : '—'}
                      {lead.device?.pixelRatio ? ` · ${lead.device.pixelRatio}x` : ''}
                      {lead.device?.colorDepth ? ` · ${lead.device.colorDepth}-bit` : ''}
                    </div>
                  </div>

                  {(lead.device?.cpuCores || lead.device?.deviceMemoryGb) && (
                    <div style={SPEC_TILE_STYLE}>
                      <div style={SPEC_LABEL_STYLE}>Hardware</div>
                      <div style={SPEC_VALUE_STYLE}>
                        {[
                          lead.device?.cpuCores ? `${lead.device.cpuCores} CPU cores` : '',
                          lead.device?.deviceMemoryGb ? `~${lead.device.deviceMemoryGb} GB RAM` : '',
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </div>
                    </div>
                  )}

                  <div style={SPEC_TILE_STYLE}>
                    <div style={SPEC_LABEL_STYLE}>Language</div>
                    <div style={SPEC_VALUE_STYLE}>
                      {lead.device?.languages?.length
                        ? lead.device.languages.join(', ')
                        : lead.device?.language || '—'}
                    </div>
                  </div>

                  <div style={{ ...SPEC_TILE_STYLE, gridColumn: '1 / -1', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {lead.device?.colorScheme && (
                      <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 7px', borderRadius: 9999, background: lead.device.colorScheme === 'dark' ? '#0f172a' : '#fef9c3', color: lead.device.colorScheme === 'dark' ? '#f8fafc' : '#854d0e' }}>
                        {lead.device.colorScheme === 'dark' ? 'Dark Mode' : 'Light Mode'}
                      </span>
                    )}
                    {typeof lead.device?.maxTouchPoints === 'number' && (
                      <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 7px', borderRadius: 9999, background: '#e2e8f0', color: '#334155' }}>
                        {lead.device.maxTouchPoints > 0 ? `Touch (${lead.device.maxTouchPoints} pts)` : 'Non-Touch'}
                      </span>
                    )}
                    {lead.device?.reducedMotion && (
                      <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 7px', borderRadius: 9999, background: '#ede9fe', color: '#6d28d9' }}>
                        Reduced Motion
                      </span>
                    )}
                    {lead.device?.cookiesEnabled === false && (
                      <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 7px', borderRadius: 9999, background: '#fee2e2', color: '#b91c1c' }}>
                        Cookies Disabled
                      </span>
                    )}
                    {lead.device?.doNotTrack === '1' && (
                      <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 7px', borderRadius: 9999, background: '#f1f5f9', color: '#475569' }}>
                        DNT Enabled
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Attribution & Campaign Tracking */}
              <div style={CARD_STYLE}>
                <div style={SECTION_HEADER_STYLE}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Globe size={14} color="#2563eb" />
                    <span>Traffic Attribution &amp; Campaigns</span>
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: 12.5, color: '#334155' }}>
                  <div><strong>Landing Page:</strong> <code style={{ fontSize: 11.5 }}>{lead.landingPage || '—'}</code></div>
                  <div><strong>Submitted On:</strong> <code style={{ fontSize: 11.5 }}>{lead.pagePath || '—'}</code></div>
                  <div><strong>Referrer:</strong> {lead.referrer || 'Direct'}</div>

                  {hasUtmOrClicks && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
                      {[
                        ['Source', lead.utm?.source],
                        ['Medium', lead.utm?.medium],
                        ['Campaign', lead.utm?.campaign],
                        ['Term', lead.utm?.term],
                        ['Content', lead.utm?.content],
                        ['GCLID', lead.utm?.gclid ? `${String(lead.utm.gclid).slice(0, 18)}…` : ''],
                        ['FBCLID', lead.utm?.fbclid ? `${String(lead.utm.fbclid).slice(0, 18)}…` : ''],
                      ]
                        .filter(([, v]) => Boolean(v))
                        .map(([k, v]) => (
                          <span
                            key={k as string}
                            title={k === 'GCLID' ? lead.utm.gclid : k === 'FBCLID' ? lead.utm.fbclid : String(v)}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 4,
                              fontSize: 11,
                              padding: '3px 7px',
                              borderRadius: 6,
                              background: '#eff6ff',
                              border: '1px solid #bfdbfe',
                              color: '#1e40af',
                            }}
                          >
                            <Tag size={10} />
                            <strong>{k}:</strong> {v}
                          </span>
                        ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Session Journey */}
              {lead.engagementSnapshot?.pageJourney?.length > 0 && (
                <div style={CARD_STYLE}>
                  <div style={SECTION_HEADER_STYLE}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <Navigation size={14} color="#2563eb" />
                      <span>Visitor Journey</span>
                    </span>
                    <span style={{ fontSize: 11.5, fontWeight: 500, color: '#64748b' }}>
                      {lead.engagementSnapshot.pagesVisitedCount} pages · {formatDuration(lead.engagementSnapshot.totalTimeOnSiteSec)} total
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                    {lead.engagementSnapshot.pageJourney.map((p: any, i: number) => {
                      const scroll = Math.min(100, Math.max(0, p.scrollDepthPct || 0));
                      return (
                        <div key={i} style={{ padding: '7px 10px', background: '#f8fafc', borderRadius: 8, border: '1px solid #f1f5f9' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, gap: 8 }}>
                            <span style={{ fontWeight: 500, color: '#0f172a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              {i + 1}. {p.path}
                            </span>
                            <span style={{ color: '#64748b', fontSize: 11.5, whiteSpace: 'nowrap' }}>
                              {formatDuration(p.durationSec)} · {scroll}% scroll
                            </span>
                          </div>
                          <div style={{ height: 3, background: '#e2e8f0', borderRadius: 9999, marginTop: 5, overflow: 'hidden' }}>
                            <div style={{ width: `${scroll}%`, height: '100%', background: '#3b82f6', borderRadius: 9999 }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Multi-Session History */}
              {visitorSessions.length > 1 && (
                <div style={CARD_STYLE}>
                  <div style={SECTION_HEADER_STYLE}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <Layers size={14} color="#2563eb" />
                      <span>Visitor Sessions ({visitorSessions.length})</span>
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {visitorSessions.map((vs: any) => (
                      <div key={vs._id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#475569', background: '#f8fafc', padding: '6px 9px', borderRadius: 7 }}>
                        <span>{new Date(vs.startedAt).toLocaleDateString('en-IN')} · <code style={{ fontSize: 11.5 }}>{vs.landingPage}</code></span>
                        <span style={{ whiteSpace: 'nowrap' }}>{vs.pageCount}p · {formatDuration(vs.totalDurationSec)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Previous Leads */}
              {relatedLeads.length > 0 && (
                <div style={{ ...CARD_STYLE, border: '1px solid #fde68a', background: '#fffbeb' }}>
                  <div style={{ ...SECTION_HEADER_STYLE, color: '#92400e', marginBottom: 6 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <History size={14} />
                      <span>Previous Submissions from Same Visitor/Email</span>
                    </span>
                  </div>
                  {relatedLeads.map((rl: any) => (
                    <div key={rl._id} style={{ fontSize: 12, color: '#78350f', padding: '3px 0' }}>
                      • {rl.leadType.toUpperCase()} ({rl.status}) on {rl.pagePath || '/'} — {new Date(rl.createdAt).toLocaleDateString('en-IN')}
                    </div>
                  ))}
                </div>
              )}

              {/* CRM Notes */}
              <div style={CARD_STYLE}>
                <div style={SECTION_HEADER_STYLE}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <MessageSquare size={14} color="#2563eb" />
                    <span>Internal CRM Notes ({lead.notes?.length || 0})</span>
                  </span>
                </div>

                <form onSubmit={handleAddNote} style={{ display: 'flex', gap: 8, marginBottom: lead.notes?.length ? 12 : 0 }}>
                  <input
                    type="text"
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Add a follow-up note..."
                    style={{
                      flex: 1,
                      padding: '8px 10px',
                      borderRadius: 8,
                      border: '1px solid #cbd5e1',
                      fontSize: 13,
                      outline: 'none',
                    }}
                  />
                  <button
                    type="submit"
                    disabled={saving || !noteText.trim()}
                    style={{
                      padding: '8px 14px',
                      borderRadius: 8,
                      border: 'none',
                      background: '#0f172a',
                      color: '#fff',
                      fontSize: 12.5,
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                    }}
                  >
                    <Send size={12} />
                    <span>Add</span>
                  </button>
                </form>

                {lead.notes?.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {(lead.notes || []).slice().reverse().map((n: any, idx: number) => (
                      <div key={idx} style={{ background: '#f8fafc', padding: 10, borderRadius: 8, fontSize: 12.5 }}>
                        <div style={{ color: '#0f172a', marginBottom: 4 }}>{n.text}</div>
                        <div style={{ fontSize: 11, color: '#64748b', display: 'flex', alignItems: 'center', gap: 4 }}>
                          <Clock size={10} />
                          <span>{n.author} · {new Date(n.createdAt).toLocaleString('en-IN')}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Status History Audit Log */}
              {lead.statusHistory?.length > 0 && (
                <div style={CARD_STYLE}>
                  <div style={SECTION_HEADER_STYLE}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <History size={14} color="#2563eb" />
                      <span>Status History</span>
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                    {lead.statusHistory.slice().reverse().map((sh: any, idx: number) => (
                      <div key={idx} style={{ fontSize: 12, color: '#475569', display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                        <span><strong>{sh.status}</strong>{sh.note ? ` — ${sh.note}` : ''}</span>
                        <span style={{ fontSize: 11, color: '#64748b', whiteSpace: 'nowrap' }}>
                          {new Date(sh.changedAt).toLocaleString('en-IN')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
