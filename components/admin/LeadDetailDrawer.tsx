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

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 23, 42, 0.5)',
        backdropFilter: 'blur(2px)',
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
          maxWidth: '580px',
          height: '100vh',
          background: '#ffffff',
          boxShadow: '-10px 0 30px rgba(15, 23, 42, 0.15)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '18px 24px',
            borderBottom: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: '#f8fafc',
          }}
        >
          <div>
            <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: '#0f172a' }}>
              {loading ? 'Loading...' : lead?.name || lead?.email || 'Lead Details'}
            </h3>
            {lead && (
              <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>
                {lead.leadType.toUpperCase()} · {lead.formSource || lead.serviceInterest || 'Website'}
                {lead.isRepeatLead && (
                  <span
                    style={{
                      marginLeft: 8,
                      padding: '1px 6px',
                      borderRadius: 4,
                      background: '#fef3c7',
                      color: '#b45309',
                      fontWeight: 600,
                      fontSize: 11,
                    }}
                  >
                    Repeat Lead ({lead.previousLeadCount} prior)
                  </span>
                )}
              </div>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {lead && (
              <button
                type="button"
                onClick={handleDelete}
                disabled={saving}
                title="Delete lead"
                style={{
                  padding: '6px 10px',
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
                padding: '6px 10px',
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
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 20 }}>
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
              {/* Quick Actions */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {lead.email && (
                  <a
                    href={`mailto:${lead.email}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '7px 12px',
                      borderRadius: 8,
                      background: '#eff6ff',
                      color: '#1d4ed8',
                      fontSize: 12.5,
                      fontWeight: 600,
                      textDecoration: 'none',
                    }}
                  >
                    <Mail size={13} />
                    <span>{lead.email}</span>
                  </a>
                )}
                {lead.mobile && (
                  <a
                    href={`tel:${lead.mobile}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '7px 12px',
                      borderRadius: 8,
                      background: '#f0fdf4',
                      color: '#15803d',
                      fontSize: 12.5,
                      fontWeight: 600,
                      textDecoration: 'none',
                    }}
                  >
                    <Phone size={13} />
                    <span>{lead.mobile}</span>
                  </a>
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

              {/* Email Delivery Status */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 12px',
                  borderRadius: 8,
                  fontSize: 12,
                  background:
                    lead.leadType === 'newsletter'
                      ? '#f8fafc'
                      : lead.emailSent
                      ? '#f0fdf4'
                      : '#fef2f2',
                  color:
                    lead.leadType === 'newsletter'
                      ? '#475569'
                      : lead.emailSent
                      ? '#15803d'
                      : '#b91c1c',
                  border: `1px solid ${
                    lead.leadType === 'newsletter'
                      ? '#e2e8f0'
                      : lead.emailSent
                      ? '#bbf7d0'
                      : '#fecaca'
                  }`,
                }}
              >
                {lead.leadType === 'newsletter' ? (
                  <>
                    <CheckCircle2 size={14} />
                    <span>Notification email: N/A (stored in DB only)</span>
                  </>
                ) : lead.emailSent ? (
                  <>
                    <CheckCircle2 size={14} />
                    <span>Notification email sent successfully</span>
                  </>
                ) : (
                  <>
                    <AlertCircle size={14} />
                    <span>
                      Email delivery failed{lead.emailError ? `: ${lead.emailError}` : ''}
                    </span>
                  </>
                )}
              </div>

              {/* CRM Status & Priority */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 12,
                  padding: 14,
                  borderRadius: 10,
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                }}
              >
                <div>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: 4 }}>
                    Pipeline Status
                  </label>
                  <select
                    value={lead.status}
                    disabled={saving}
                    onChange={(e) => handlePatch({ status: e.target.value }, `Status changed to ${e.target.value}`)}
                    style={{
                      width: '100%',
                      padding: '7px 10px',
                      borderRadius: 7,
                      border: '1px solid #cbd5e1',
                      fontSize: 13,
                      fontWeight: 600,
                      background: '#fff',
                    }}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: 4 }}>
                    Priority
                  </label>
                  <select
                    value={lead.priority || 'medium'}
                    disabled={saving}
                    onChange={(e) => handlePatch({ priority: e.target.value }, `Priority set to ${e.target.value}`)}
                    style={{
                      width: '100%',
                      padding: '7px 10px',
                      borderRadius: 7,
                      border: '1px solid #cbd5e1',
                      fontSize: 13,
                      fontWeight: 600,
                      background: '#fff',
                      textTransform: 'capitalize',
                    }}
                  >
                    {PRIORITY_OPTIONS.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Submission Content */}
              <div style={{ border: '1px solid #e2e8f0', borderRadius: 10, padding: 14 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#0f172a', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Building2 size={14} color="#2563eb" />
                  <span>Submission Details</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 12.5, color: '#334155', marginBottom: 10 }}>
                  {lead.company && <div><strong>Company:</strong> {lead.company}</div>}
                  {lead.designation && <div><strong>Designation:</strong> {lead.designation}</div>}
                  {lead.role && <div><strong>Applied Role:</strong> {lead.role}</div>}
                  {lead.brochureName && <div><strong>Brochure:</strong> {lead.brochureName}</div>}
                  {lead.serviceInterest && <div><strong>Interest:</strong> {lead.serviceInterest}</div>}
                  {lead.linkedin && /^https?:\/\//i.test(lead.linkedin) && (
                    <div>
                      <strong>LinkedIn:</strong>{' '}
                      <a href={lead.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb' }}>
                        View Profile
                      </a>
                    </div>
                  )}
                </div>
                {(lead.requirements || lead.coverLetter) && (
                  <div style={{ background: '#f8fafc', padding: 10, borderRadius: 8, fontSize: 13, color: '#1e293b', whiteSpace: 'pre-wrap', lineHeight: 1.5 }}>
                    {lead.requirements || lead.coverLetter}
                  </div>
                )}
              </div>

              {/* Attribution & Device */}
              <div style={{ border: '1px solid #e2e8f0', borderRadius: 10, padding: 14 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#0f172a', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Globe size={14} color="#2563eb" />
                  <span>Attribution &amp; Device Intelligence</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12.5, color: '#475569' }}>
                  <div><strong>Landing Page:</strong> <code>{lead.landingPage || '—'}</code></div>
                  <div><strong>Submitted On:</strong> <code>{lead.pagePath || '—'}</code></div>
                  <div><strong>Referrer:</strong> {lead.referrer || 'Direct'}</div>
                  {(lead.utm?.source || lead.utm?.campaign) && (
                    <div>
                      <strong>UTM:</strong> {[lead.utm.source, lead.utm.medium, lead.utm.campaign].filter(Boolean).join(' / ')}
                    </div>
                  )}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Monitor size={13} />
                    <span>
                      {lead.device?.type || 'unknown'} · {lead.device?.browser || 'Unknown'} ({lead.device?.os || 'Unknown'})
                      {lead.device?.screenWidth ? ` · ${lead.device.screenWidth}×${lead.device.screenHeight}` : ''}
                    </span>
                  </div>
                  {(lead.geo?.country || lead.geo?.city) && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <MapPin size={13} />
                      <span>{[lead.geo.city, lead.geo.region, lead.geo.country].filter(Boolean).join(', ')}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Session Journey */}
              {lead.engagementSnapshot?.pageJourney?.length > 0 && (
                <div style={{ border: '1px solid #e2e8f0', borderRadius: 10, padding: 14 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#0f172a', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Navigation size={14} color="#2563eb" />
                    <span>
                      Visitor Journey ({lead.engagementSnapshot.pagesVisitedCount} pages · {lead.engagementSnapshot.totalTimeOnSiteSec}s total)
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {lead.engagementSnapshot.pageJourney.map((p: any, i: number) => (
                      <div
                        key={i}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontSize: 12,
                          padding: '6px 8px',
                          background: '#f8fafc',
                          borderRadius: 6,
                        }}
                      >
                        <span style={{ fontWeight: 500, color: '#0f172a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '65%' }}>
                          {i + 1}. {p.path}
                        </span>
                        <span style={{ color: '#64748b', fontSize: 11.5 }}>
                          {p.durationSec || 0}s · {p.scrollDepthPct || 0}% scroll
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Multi-Session History */}
              {visitorSessions.length > 1 && (
                <div style={{ border: '1px solid #e2e8f0', borderRadius: 10, padding: 14 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#0f172a', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Layers size={14} color="#2563eb" />
                    <span>Visitor Sessions ({visitorSessions.length})</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {visitorSessions.map((vs: any) => (
                      <div key={vs._id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#475569', background: '#f8fafc', padding: '6px 8px', borderRadius: 6 }}>
                        <span>{new Date(vs.startedAt).toLocaleDateString()} · <code>{vs.landingPage}</code></span>
                        <span>{vs.pageCount}p · {vs.totalDurationSec}s</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Previous Leads */}
              {relatedLeads.length > 0 && (
                <div style={{ border: '1px solid #fde68a', background: '#fffbeb', borderRadius: 10, padding: 14 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#92400e', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <History size={14} />
                    <span>Previous Submissions from Same Visitor/Email</span>
                  </div>
                  {relatedLeads.map((rl: any) => (
                    <div key={rl._id} style={{ fontSize: 12, color: '#78350f', padding: '3px 0' }}>
                      • {rl.leadType.toUpperCase()} ({rl.status}) on {rl.pagePath || '/'} — {new Date(rl.createdAt).toLocaleDateString()}
                    </div>
                  ))}
                </div>
              )}

              {/* CRM Notes */}
              <div style={{ border: '1px solid #e2e8f0', borderRadius: 10, padding: 14 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#0f172a', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <MessageSquare size={14} color="#2563eb" />
                  <span>Internal CRM Notes ({lead.notes?.length || 0})</span>
                </div>

                <form onSubmit={handleAddNote} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                  <input
                    type="text"
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Add a follow-up note..."
                    style={{
                      flex: 1,
                      padding: '8px 10px',
                      borderRadius: 7,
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
                      borderRadius: 7,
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

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {(lead.notes || []).slice().reverse().map((n: any, idx: number) => (
                    <div key={idx} style={{ background: '#f8fafc', padding: 10, borderRadius: 8, fontSize: 12.5 }}>
                      <div style={{ color: '#0f172a', marginBottom: 4 }}>{n.text}</div>
                      <div style={{ fontSize: 11, color: '#64748b', display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Clock size={10} />
                        <span>{n.author} · {new Date(n.createdAt).toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status History Audit Log */}
              {lead.statusHistory?.length > 0 && (
                <div style={{ border: '1px solid #e2e8f0', borderRadius: 10, padding: 14 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#0f172a', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <History size={14} color="#2563eb" />
                    <span>Status History</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                    {lead.statusHistory.slice().reverse().map((sh: any, idx: number) => (
                      <div key={idx} style={{ fontSize: 12, color: '#475569', display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                        <span><strong>{sh.status}</strong>{sh.note ? ` — ${sh.note}` : ''}</span>
                        <span style={{ fontSize: 11, color: '#64748b', whiteSpace: 'nowrap' }}>
                          {new Date(sh.changedAt).toLocaleString()}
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
