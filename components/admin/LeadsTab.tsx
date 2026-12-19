'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Users,
  Sparkles,
  CheckCircle2,
  Download,
  Search,
  X,
  Eye,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Briefcase,
  Mail,
  Phone,
  RefreshCw,
} from 'lucide-react';
import LeadDetailDrawer from './LeadDetailDrawer';

interface LeadsTabProps {
  mode: 'leads' | 'applications';
  showToast: (type: 'success' | 'error' | 'info', message: string) => void;
  onUnauthorized?: () => void;
  onSummaryUpdate?: (summary: { newBusinessLeads: number; newApplications: number }) => void;
}

const STATUS_BADGE_STYLES: Record<string, { bg: string; color: string }> = {
  New: { bg: '#eff6ff', color: '#1d4ed8' },
  Contacted: { bg: '#fef3c7', color: '#b45309' },
  Qualified: { bg: '#f3e8ff', color: '#7e22ce' },
  Converted: { bg: '#dcfce7', color: '#15803d' },
  Lost: { bg: '#f1f5f9', color: '#64748b' },
};

export default function LeadsTab({ mode, showToast, onUnauthorized, onSummaryUpdate }: LeadsTabProps) {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState(
    mode === 'applications' ? 'apply' : 'contact,brochure,newsletter'
  );
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [statusCounts, setStatusCounts] = useState<Record<string, number>>({});
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);

  const showToastRef = useRef(showToast);
  const onUnauthorizedRef = useRef(onUnauthorized);
  const onSummaryUpdateRef = useRef(onSummaryUpdate);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    showToastRef.current = showToast;
    onUnauthorizedRef.current = onUnauthorized;
    onSummaryUpdateRef.current = onSummaryUpdate;
  }, [showToast, onUnauthorized, onSummaryUpdate]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchLeads = useCallback(async () => {
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    try {
      const params = new URLSearchParams({
        leadType: typeFilter,
        status: statusFilter,
        page: String(page),
        limit: String(limit),
      });
      if (debouncedSearch) params.set('search', debouncedSearch);

      const res = await fetch(`/api/leads?${params.toString()}`, {
        signal: controller.signal,
      });
      if (res.status === 401) {
        onUnauthorizedRef.current?.();
        return;
      }
      const json = await res.json();
      if (controller.signal.aborted) return;

      if (json.success) {
        setLeads(json.data || []);
        setTotal(json.pagination?.total || 0);
        setTotalPages(json.pagination?.totalPages || 1);
        setStatusCounts(json.summary?.statusCounts || {});
        if (onSummaryUpdateRef.current && json.summary) {
          onSummaryUpdateRef.current({
            newBusinessLeads: json.summary.newBusinessLeads || 0,
            newApplications: json.summary.newApplications || 0,
          });
        }
      } else {
        showToastRef.current('error', json.error || 'Failed to load leads');
      }
    } catch (err: any) {
      if (err?.name !== 'AbortError') {
        showToastRef.current('error', 'Failed to load leads');
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, [typeFilter, statusFilter, debouncedSearch, page, limit]);

  useEffect(() => {
    fetchLeads();
    return () => {
      if (abortRef.current) abortRef.current.abort();
    };
  }, [fetchLeads]);

  const handleQuickStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.status === 401) {
        onUnauthorizedRef.current?.();
        return;
      }
      const json = await res.json();
      if (json.success) {
        showToastRef.current('success', `Status updated to ${newStatus}`);
        fetchLeads();
      } else {
        showToastRef.current('error', json.error || 'Failed to update status');
      }
    } catch {
      showToastRef.current('error', 'Failed to update status');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this record permanently?')) return;
    try {
      const res = await fetch(`/api/leads/${id}`, { method: 'DELETE' });
      if (res.status === 401) {
        onUnauthorizedRef.current?.();
        return;
      }
      const json = await res.json();
      if (json.success) {
        showToastRef.current('success', 'Record deleted');
        if (selectedLeadId === id) setSelectedLeadId(null);
        fetchLeads();
      } else {
        showToastRef.current('error', json.error || 'Delete failed');
      }
    } catch {
      showToastRef.current('error', 'Delete failed');
    }
  };

  const handleExportCsv = async () => {
    try {
      const params = new URLSearchParams({
        leadType: typeFilter,
        status: statusFilter,
      });
      if (debouncedSearch) params.set('search', debouncedSearch);

      const res = await fetch(`/api/leads/export?${params.toString()}`);
      if (res.status === 401) {
        onUnauthorizedRef.current?.();
        return;
      }
      if (!res.ok) {
        showToastRef.current('error', 'Failed to export CSV');
        return;
      }
      const truncated = res.headers.get('X-Export-Truncated') === 'true';
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `tetrahedron-leads-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      if (truncated) {
        showToastRef.current('info', 'Export capped at the latest 5,000 rows. Narrow filters for more.');
      } else {
        showToastRef.current('success', 'CSV exported successfully');
      }
    } catch {
      showToastRef.current('error', 'CSV export failed');
    }
  };

  const totalAll = Object.values(statusCounts).reduce((a, b) => a + b, 0);
  const qualifiedOrConverted = (statusCounts.Qualified || 0) + (statusCounts.Converted || 0);

  return (
    <div>
      {/* Title Row */}
      <div className="adm-title-row">
        <div>
          <h1 className="adm-title-heading">
            {mode === 'applications' ? 'Job Applications' : 'Lead Management & CRM'}
          </h1>
          <p className="adm-title-subtext">
            {mode === 'applications'
              ? 'Track career applicants, roles, LinkedIn profiles, and hiring pipeline'
              : 'Track contact inquiries, brochure downloads, newsletter signups, and visitor attribution'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            type="button"
            onClick={fetchLeads}
            className="adm-nav-site-btn"
            style={{ cursor: 'pointer' }}
          >
            <RefreshCw size={14} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="adm-btn-create-top"
          >
            <Download size={15} />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="adm-kpi-grid">
        <div className="adm-kpi-card">
          <div className="adm-kpi-icon" style={{ background: '#eff6ff', color: '#2563eb' }}>
            {mode === 'applications' ? <Briefcase size={20} /> : <Users size={20} />}
          </div>
          <div>
            <span className="adm-kpi-val">{totalAll}</span>
            <span className="adm-kpi-name">
              {mode === 'applications' ? 'Total Applicants' : 'Total Leads'}
            </span>
          </div>
        </div>

        <div className="adm-kpi-card">
          <div className="adm-kpi-icon" style={{ background: '#fef3c7', color: '#d97706' }}>
            <Sparkles size={20} />
          </div>
          <div>
            <span className="adm-kpi-val">{statusCounts.New || 0}</span>
            <span className="adm-kpi-name">New (Unactioned)</span>
          </div>
        </div>

        <div className="adm-kpi-card">
          <div className="adm-kpi-icon" style={{ background: '#f3e8ff', color: '#9333ea' }}>
            <CheckCircle2 size={20} />
          </div>
          <div>
            <span className="adm-kpi-val">{qualifiedOrConverted}</span>
            <span className="adm-kpi-name">Qualified / Converted</span>
          </div>
        </div>

        <div className="adm-kpi-card">
          <div className="adm-kpi-icon" style={{ background: '#f0fdf4', color: '#16a34a' }}>
            <CheckCircle2 size={20} />
          </div>
          <div>
            <span className="adm-kpi-val">
              {totalAll > 0 ? `${Math.round(((statusCounts.Converted || 0) / totalAll) * 100)}%` : '0%'}
            </span>
            <span className="adm-kpi-name">Conversion Rate</span>
          </div>
        </div>
      </div>

      {/* Table Panel */}
      <div className="adm-table-panel">
        <div className="adm-table-toolbar">
          <div className="adm-filter-tabs">
            {['all', 'New', 'Contacted', 'Qualified', 'Converted', 'Lost'].map((st) => (
              <button
                key={st}
                onClick={() => {
                  setStatusFilter(st);
                  setPage(1);
                }}
                className={`adm-filter-tab ${statusFilter === st ? 'active' : ''}`}
              >
                {st === 'all' ? 'All' : st}{' '}
                <span className="adm-filter-count">
                  {st === 'all' ? totalAll : statusCounts[st] || 0}
                </span>
              </button>
            ))}
          </div>

          <div className="adm-toolbar-right-box">
            <div className="adm-search-box">
              <Search size={15} className="adm-search-icon" />
              <input
                placeholder="Search name, email, company, page..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="adm-search-input"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="adm-search-clear-btn"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            {mode === 'leads' && (
              <select
                value={typeFilter}
                onChange={(e) => {
                  setTypeFilter(e.target.value);
                  setPage(1);
                }}
                className="adm-cat-dropdown"
              >
                <option value="contact,brochure,newsletter">All Lead Types</option>
                <option value="contact">Contact Inquiries</option>
                <option value="brochure">Brochure Downloads</option>
                <option value="newsletter">Newsletter / Quick Email</option>
              </select>
            )}
          </div>
        </div>

        <div className="adm-table-responsive">
          <table className="adm-data-table">
            <thead>
              <tr>
                <th>{mode === 'applications' ? 'Applicant' : 'Contact'}</th>
                <th>{mode === 'applications' ? 'Applied Role' : 'Company & Source'}</th>
                <th>Attribution</th>
                <th>Status</th>
                <th>Engagement</th>
                <th>Received</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="adm-empty-cell">
                    Loading records...
                  </td>
                </tr>
              ) : leads.length === 0 ? (
                <tr>
                  <td colSpan={7} className="adm-empty-cell">
                    No records found matching your filters.
                  </td>
                </tr>
              ) : (
                leads.map((l) => {
                  const stStyle = STATUS_BADGE_STYLES[l.status] || STATUS_BADGE_STYLES.New;
                  return (
                    <tr
                      key={l._id}
                      className="adm-table-data-row"
                      style={{ cursor: 'pointer' }}
                      onClick={() => setSelectedLeadId(l._id)}
                    >
                      <td>
                        <div style={{ fontWeight: 600, color: '#0f172a', fontSize: 13.5 }}>
                          {l.name || '—'}
                          {l.isRepeatLead && (
                            <span
                              style={{
                                marginLeft: 6,
                                fontSize: 10,
                                padding: '1px 5px',
                                borderRadius: 4,
                                background: '#fef3c7',
                                color: '#b45309',
                              }}
                            >
                              Repeat
                            </span>
                          )}
                        </div>
                        <div style={{ fontSize: 12, color: '#64748b', display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                          <Mail size={11} />
                          <span>{l.email}</span>
                        </div>
                        {l.mobile && (
                          <div style={{ fontSize: 11.5, color: '#64748b', display: 'flex', alignItems: 'center', gap: 6, marginTop: 1 }}>
                            <Phone size={11} />
                            <span>{l.mobile}</span>
                          </div>
                        )}
                      </td>

                      <td>
                        {mode === 'applications' ? (
                          <div>
                            <span className="adm-category-pill">{l.role || 'General'}</span>
                          </div>
                        ) : (
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 13, color: '#1e293b' }}>
                              {l.company || '—'}
                            </div>
                            <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 2 }}>
                              <span className="adm-category-pill" style={{ marginRight: 6 }}>
                                {l.leadType}
                              </span>
                              {l.formSource || l.serviceInterest}
                            </div>
                          </div>
                        )}
                      </td>

                      <td>
                        <div style={{ fontSize: 12, color: '#334155' }}>
                          <code>{l.pagePath || '/'}</code>
                        </div>
                        <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>
                          {l.utm?.source ? `UTM: ${l.utm.source}` : l.referrer ? 'Referral' : 'Direct'} · {l.device?.type || 'unknown'}
                        </div>
                      </td>

                      <td onClick={(e) => e.stopPropagation()}>
                        <select
                          value={l.status}
                          onChange={(e) => handleQuickStatusChange(l._id, e.target.value)}
                          style={{
                            padding: '4px 8px',
                            borderRadius: 9999,
                            border: 'none',
                            fontSize: 12,
                            fontWeight: 600,
                            background: stStyle.bg,
                            color: stStyle.color,
                            cursor: 'pointer',
                          }}
                        >
                          {['New', 'Contacted', 'Qualified', 'Converted', 'Lost'].map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>

                      <td>
                        <div style={{ fontSize: 12, color: '#334155' }}>
                          {l.engagementSnapshot?.pagesVisitedCount || 0} pages
                        </div>
                        <div style={{ fontSize: 11, color: '#64748b' }}>
                          {l.engagementSnapshot?.totalTimeOnSiteSec || 0}s on site
                        </div>
                      </td>

                      <td>
                        <div style={{ fontSize: 12, color: '#334155' }}>
                          {new Date(l.createdAt).toLocaleDateString('en-IN', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </div>
                        <div style={{ fontSize: 11, color: '#64748b' }}>
                          {new Date(l.createdAt).toLocaleTimeString('en-IN', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </div>
                      </td>

                      <td onClick={(e) => e.stopPropagation()}>
                        <div className="adm-row-actions">
                          <button
                            type="button"
                            onClick={() => setSelectedLeadId(l._id)}
                            className="adm-btn-view-row"
                            title="View full details"
                          >
                            <Eye size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(l._id)}
                            className="adm-btn-delete-row"
                            title="Delete"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="adm-table-footer">
          <div className="adm-footer-info">
            Showing <strong>{total === 0 ? 0 : (page - 1) * limit + 1}</strong> to{' '}
            <strong>{Math.min(page * limit, total)}</strong> of <strong>{total}</strong>
          </div>
          <div className="adm-footer-controls">
            <div className="adm-per-page">
              <span>Per page:</span>
              <select
                value={limit}
                onChange={(e) => {
                  setLimit(Number(e.target.value));
                  setPage(1);
                }}
                className="adm-select-page-size"
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
            </div>
            <div className="adm-pagination-btns">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="adm-page-nav-btn"
              >
                <ChevronLeft size={15} />
                <span>Prev</span>
              </button>
              <span className="adm-page-label">
                Page <strong>{page}</strong> of <strong>{totalPages}</strong>
              </span>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="adm-page-nav-btn"
              >
                <span>Next</span>
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <LeadDetailDrawer
        leadId={selectedLeadId}
        onClose={() => setSelectedLeadId(null)}
        onUpdated={fetchLeads}
        onDeleted={() => fetchLeads()}
        onUnauthorized={onUnauthorized}
        showToast={showToast}
      />
    </div>
  );
}
