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
  ArrowUpDown,
  ExternalLink,
  RotateCcw,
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

function getDateRangeBounds(preset: string): { dateFrom?: string; dateTo?: string } {
  if (preset === 'all') return {};
  const now = new Date();
  const to = now.toISOString().slice(0, 10);
  if (preset === 'today') return { dateFrom: to, dateTo: to };
  const days = preset === '7d' ? 7 : preset === '30d' ? 30 : preset === '90d' ? 90 : 0;
  if (!days) return {};
  const from = new Date(now.getTime() - (days - 1) * 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);
  return { dateFrom: from, dateTo: to };
}

export default function LeadsTab({ mode, showToast, onUnauthorized, onSummaryUpdate }: LeadsTabProps) {
  const defaultTypeFilter = mode === 'applications' ? 'apply' : 'contact,brochure,newsletter';

  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState(defaultTypeFilter);
  const [datePreset, setDatePreset] = useState('all');
  const [sourceFilter, setSourceFilter] = useState('all');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [repeatOnly, setRepeatOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'createdAt' | 'name' | 'status' | 'priority'>('createdAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [statusCounts, setStatusCounts] = useState<Record<string, number>>({});
  const [distinctRolesCount, setDistinctRolesCount] = useState(0);
  const [filterOptions, setFilterOptions] = useState<{
    sources: string[];
    serviceInterests: string[];
    roles: string[];
  }>({ sources: [], serviceInterests: [], roles: [] });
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

  const hasActiveFilters =
    statusFilter !== 'all' ||
    typeFilter !== defaultTypeFilter ||
    datePreset !== 'all' ||
    sourceFilter !== 'all' ||
    serviceFilter !== 'all' ||
    priorityFilter !== 'all' ||
    repeatOnly ||
    Boolean(debouncedSearch);

  const clearAllFilters = () => {
    setStatusFilter('all');
    setTypeFilter(defaultTypeFilter);
    setDatePreset('all');
    setSourceFilter('all');
    setServiceFilter('all');
    setPriorityFilter('all');
    setRepeatOnly(false);
    setSearch('');
    setDebouncedSearch('');
    setPage(1);
  };

  const handleSort = (field: 'createdAt' | 'name' | 'status' | 'priority') => {
    if (sortBy === field) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortOrder(field === 'name' ? 'asc' : 'desc');
    }
    setPage(1);
  };

  const fetchLeads = useCallback(async () => {
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    try {
      const { dateFrom, dateTo } = getDateRangeBounds(datePreset);
      const params = new URLSearchParams({
        leadType: typeFilter,
        status: statusFilter,
        page: String(page),
        limit: String(limit),
        sortBy,
        sortOrder,
      });
      if (debouncedSearch) params.set('search', debouncedSearch);
      if (sourceFilter !== 'all') params.set('source', sourceFilter);
      if (serviceFilter !== 'all') params.set('serviceInterest', serviceFilter);
      if (priorityFilter !== 'all') params.set('priority', priorityFilter);
      if (repeatOnly) params.set('repeatOnly', 'true');
      if (dateFrom) params.set('dateFrom', dateFrom);
      if (dateTo) params.set('dateTo', dateTo);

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
        setDistinctRolesCount(json.summary?.distinctRolesCount || 0);
        if (json.filterOptions) {
          setFilterOptions({
            sources: json.filterOptions.sources || [],
            serviceInterests: json.filterOptions.serviceInterests || [],
            roles: json.filterOptions.roles || [],
          });
        }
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
  }, [
    typeFilter,
    statusFilter,
    datePreset,
    sourceFilter,
    serviceFilter,
    priorityFilter,
    repeatOnly,
    sortBy,
    sortOrder,
    debouncedSearch,
    page,
    limit,
  ]);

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
      const { dateFrom, dateTo } = getDateRangeBounds(datePreset);
      const params = new URLSearchParams({
        leadType: typeFilter,
        status: statusFilter,
      });
      if (debouncedSearch) params.set('search', debouncedSearch);
      if (sourceFilter !== 'all') params.set('source', sourceFilter);
      if (serviceFilter !== 'all') params.set('serviceInterest', serviceFilter);
      if (priorityFilter !== 'all') params.set('priority', priorityFilter);
      if (repeatOnly) params.set('repeatOnly', 'true');
      if (dateFrom) params.set('dateFrom', dateFrom);
      if (dateTo) params.set('dateTo', dateTo);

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
      a.download = `tetrahedron-${mode}-${new Date().toISOString().slice(0, 10)}.csv`;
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
            <span className="adm-kpi-name">
              {mode === 'applications' ? 'Shortlisted / Hired' : 'Qualified / Converted'}
            </span>
          </div>
        </div>

        <div className="adm-kpi-card">
          <div className="adm-kpi-icon" style={{ background: '#f0fdf4', color: '#16a34a' }}>
            {mode === 'applications' ? <Briefcase size={20} /> : <CheckCircle2 size={20} />}
          </div>
          <div>
            <span className="adm-kpi-val">
              {mode === 'applications'
                ? distinctRolesCount
                : totalAll > 0
                ? `${Math.round(((statusCounts.Converted || 0) / totalAll) * 100)}%`
                : '0%'}
            </span>
            <span className="adm-kpi-name">
              {mode === 'applications' ? 'Distinct Roles Applied' : 'Conversion Rate'}
            </span>
          </div>
        </div>
      </div>

      {/* Table Panel */}
      <div className="adm-table-panel">
        {/* Primary Toolbar */}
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
                placeholder={
                  mode === 'applications'
                    ? 'Search name, email, role, page...'
                    : 'Search name, email, company, page...'
                }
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
                  title="Clear search"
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

        {/* Secondary Advanced Filter Strip */}
        <div
          style={{
            padding: '10px 20px',
            borderBottom: '1px solid #f1f5f9',
            background: '#f8fafc',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            flexWrap: 'wrap',
          }}
        >
          <select
            value={datePreset}
            onChange={(e) => {
              setDatePreset(e.target.value);
              setPage(1);
            }}
            className="adm-select-page-size"
            style={{ height: 32, padding: '0 8px' }}
          >
            <option value="all">All Time</option>
            <option value="today">Today</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => {
              setPriorityFilter(e.target.value);
              setPage(1);
            }}
            className="adm-select-page-size"
            style={{ height: 32, padding: '0 8px' }}
          >
            <option value="all">All Priorities</option>
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>

          {filterOptions.sources.length > 0 && (
            <select
              value={sourceFilter}
              onChange={(e) => {
                setSourceFilter(e.target.value);
                setPage(1);
              }}
              className="adm-select-page-size"
              style={{ height: 32, padding: '0 8px' }}
            >
              <option value="all">All UTM Sources</option>
              {filterOptions.sources.map((src) => (
                <option key={src} value={src}>
                  UTM: {src}
                </option>
              ))}
            </select>
          )}

          {mode === 'leads' && filterOptions.serviceInterests.length > 0 && (
            <select
              value={serviceFilter}
              onChange={(e) => {
                setServiceFilter(e.target.value);
                setPage(1);
              }}
              className="adm-select-page-size"
              style={{ height: 32, padding: '0 8px' }}
            >
              <option value="all">All Services</option>
              {filterOptions.serviceInterests.map((svc) => (
                <option key={svc} value={svc}>
                  {svc}
                </option>
              ))}
            </select>
          )}

          <button
            type="button"
            onClick={() => {
              setRepeatOnly((v) => !v);
              setPage(1);
            }}
            style={{
              height: 32,
              padding: '0 10px',
              borderRadius: 6,
              border: repeatOnly ? '1px solid #d97706' : '1px solid #cbd5e1',
              background: repeatOnly ? '#fef3c7' : '#ffffff',
              color: repeatOnly ? '#92400e' : '#475569',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Repeat Only
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAllFilters}
              style={{
                height: 32,
                padding: '0 10px',
                borderRadius: 6,
                border: 'none',
                background: 'transparent',
                color: '#2563eb',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                marginLeft: 'auto',
              }}
            >
              <RotateCcw size={12} />
              <span>Clear Filters</span>
            </button>
          )}
        </div>

        <div className="adm-table-responsive">
          <table className="adm-data-table">
            <thead>
              <tr>
                <th onClick={() => handleSort('name')} style={{ cursor: 'pointer' }} title="Sort by name">
                  <div className="adm-th-sortable">
                    <span>{mode === 'applications' ? 'Applicant' : 'Contact'}</span>
                    <ArrowUpDown size={11} color={sortBy === 'name' ? '#2563eb' : '#94a3b8'} />
                  </div>
                </th>
                <th>{mode === 'applications' ? 'Applied Role' : 'Company & Source'}</th>
                <th>Attribution</th>
                <th onClick={() => handleSort('status')} style={{ cursor: 'pointer' }} title="Sort by status">
                  <div className="adm-th-sortable">
                    <span>Status</span>
                    <ArrowUpDown size={11} color={sortBy === 'status' ? '#2563eb' : '#94a3b8'} />
                  </div>
                </th>
                <th>{mode === 'applications' ? 'LinkedIn' : 'Engagement'}</th>
                <th onClick={() => handleSort('createdAt')} style={{ cursor: 'pointer' }} title="Sort by date">
                  <div className="adm-th-sortable">
                    <span>Received</span>
                    <ArrowUpDown size={11} color={sortBy === 'createdAt' ? '#2563eb' : '#94a3b8'} />
                  </div>
                </th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="adm-empty-cell" style={{ color: '#64748b' }}>
                    Loading records...
                  </td>
                </tr>
              ) : leads.length === 0 ? (
                <tr>
                  <td colSpan={7} className="adm-empty-cell">
                    {mode === 'applications' ? (
                      <Briefcase size={28} style={{ margin: '0 auto 8px', color: '#94a3b8' }} />
                    ) : (
                      <Users size={28} style={{ margin: '0 auto 8px', color: '#94a3b8' }} />
                    )}
                    <div style={{ fontWeight: 600, color: '#334155', fontSize: 14 }}>
                      {hasActiveFilters
                        ? 'No records match your current filters.'
                        : mode === 'applications'
                        ? 'No job applications yet.'
                        : 'No leads yet.'}
                    </div>
                    <div style={{ fontSize: 12.5, color: '#64748b', marginTop: 4 }}>
                      {hasActiveFilters
                        ? 'Try clearing your search or adjusting filter selections.'
                        : mode === 'applications'
                        ? 'Applications submitted from the /career page will appear here automatically.'
                        : 'Submissions from Contact, Brochure Download, and Newsletter forms will appear here automatically.'}
                    </div>
                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={clearAllFilters}
                        style={{
                          marginTop: 12,
                          padding: '6px 14px',
                          borderRadius: 7,
                          border: '1px solid #cbd5e1',
                          background: '#ffffff',
                          color: '#0f172a',
                          fontSize: 12.5,
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        Clear All Filters
                      </button>
                    )}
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

                      <td onClick={(e) => mode === 'applications' && e.stopPropagation()}>
                        {mode === 'applications' ? (
                          l.linkedin && /^https?:\/\//i.test(l.linkedin) ? (
                            <a
                              href={l.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 4,
                                fontSize: 12,
                                fontWeight: 600,
                                color: '#2563eb',
                                textDecoration: 'none',
                              }}
                            >
                              <span>Profile</span>
                              <ExternalLink size={11} />
                            </a>
                          ) : (
                            <span style={{ color: '#94a3b8', fontSize: 12 }}>—</span>
                          )
                        ) : (
                          <>
                            <div style={{ fontSize: 12, color: '#334155' }}>
                              {l.engagementSnapshot?.pagesVisitedCount || 0} pages
                            </div>
                            <div style={{ fontSize: 11, color: '#64748b' }}>
                              {l.engagementSnapshot?.totalTimeOnSiteSec || 0}s on site
                            </div>
                          </>
                        )}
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
