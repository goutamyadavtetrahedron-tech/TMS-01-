'use client';

const VISITOR_KEY = 'tetra_vid';
const SESSION_KEY = 'tetra_sid';
const SESSION_TS_KEY = 'tetra_sid_ts';
const ATTR_KEY = 'tetra_attr';
const JOURNEY_KEY = 'tetra_journey';
const PREFILL_EMAIL_KEY = 'tetra_prefill_email';
const SESSION_IDLE_MS = 30 * 60 * 1000; // 30 minutes

function generateId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function getVisitorId(): string {
  if (typeof window === 'undefined') return '';
  try {
    let vid = localStorage.getItem(VISITOR_KEY);
    if (!vid) {
      vid = generateId();
      localStorage.setItem(VISITOR_KEY, vid);
    }
    return vid;
  } catch {
    return '';
  }
}

export function getSessionId(): string {
  if (typeof window === 'undefined') return '';
  try {
    const now = Date.now();
    const lastTs = Number(sessionStorage.getItem(SESSION_TS_KEY) || '0');
    let sid = sessionStorage.getItem(SESSION_KEY);
    if (!sid || (lastTs && now - lastTs > SESSION_IDLE_MS)) {
      sid = generateId();
      sessionStorage.setItem(SESSION_KEY, sid);
    }
    sessionStorage.setItem(SESSION_TS_KEY, String(now));
    return sid;
  } catch {
    return '';
  }
}

export function captureInitialAttribution() {
  if (typeof window === 'undefined') return null;
  try {
    const existing = sessionStorage.getItem(ATTR_KEY);
    if (existing) {
      return JSON.parse(existing);
    }
    const params = new URLSearchParams(window.location.search);
    const attr = {
      landingPage: window.location.pathname + window.location.search,
      referrer: document.referrer || '',
      utm: {
        source: params.get('utm_source') || '',
        medium: params.get('utm_medium') || '',
        campaign: params.get('utm_campaign') || '',
        term: params.get('utm_term') || '',
        content: params.get('utm_content') || '',
        gclid: params.get('gclid') || '',
        fbclid: params.get('fbclid') || '',
      },
    };
    sessionStorage.setItem(ATTR_KEY, JSON.stringify(attr));
    return attr;
  } catch {
    return null;
  }
}

export function getJourney(): any[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = sessionStorage.getItem(JOURNEY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function updateJourneyPage(
  path: string,
  title: string,
  durationDeltaSec = 0,
  scrollDepthPct = 0
) {
  if (typeof window === 'undefined') return;
  try {
    const journey = getJourney();
    const last = journey[journey.length - 1];
    if (last && last.path === path) {
      last.durationSec = (last.durationSec || 0) + durationDeltaSec;
      last.scrollDepthPct = Math.max(last.scrollDepthPct || 0, scrollDepthPct);
      if (title) last.title = title;
    } else {
      journey.push({
        path,
        title,
        enteredAt: new Date().toISOString(),
        durationSec: durationDeltaSec,
        scrollDepthPct,
      });
    }
    sessionStorage.setItem(JOURNEY_KEY, JSON.stringify(journey.slice(-30)));
  } catch {
    // ignore storage errors
  }
}

export function getTrackingContext() {
  if (typeof window === 'undefined') return {};
  const visitorId = getVisitorId();
  const sessionId = getSessionId();
  const attr = captureInitialAttribution() || {};
  const journey = getJourney();
  const current = journey[journey.length - 1];

  const totalTimeOnSiteSec = journey.reduce(
    (sum: number, p: any) => sum + (p.durationSec || 0),
    0
  );

  return {
    visitorId,
    sessionId,
    landingPage: attr.landingPage || window.location.pathname,
    referrer: attr.referrer || document.referrer || '',
    utm: attr.utm || {},
    device: {
      screenWidth: window.innerWidth,
      screenHeight: window.innerHeight,
      language: navigator.language || '',
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || '',
    },
    engagementSnapshot: {
      pagesVisitedCount: journey.length,
      totalTimeOnSiteSec,
      currentPageTimeSec: current?.durationSec || 0,
      maxScrollDepthPct: current?.scrollDepthPct || 0,
      pageJourney: journey,
    },
  };
}

export function trackEvent(
  eventType: string,
  details: { label?: string; path?: string; metadata?: Record<string, any> } = {}
) {
  if (typeof window === 'undefined') return;
  const path = details.path || window.location.pathname;
  if (path.startsWith('/dashboard')) return;

  const visitorId = getVisitorId();
  const sessionId = getSessionId();
  const attr = captureInitialAttribution() || {};

  const payload = JSON.stringify({
    events: [
      {
        visitorId,
        sessionId,
        eventType,
        path,
        title: document.title || '',
        label: details.label || '',
        metadata: details.metadata || {},
        landingPage: attr.landingPage || path,
        referrer: attr.referrer || document.referrer || '',
        utm: attr.utm || {},
        device: {
          screenWidth: window.innerWidth,
          screenHeight: window.innerHeight,
          language: navigator.language || '',
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || '',
        },
      },
    ],
  });

  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([payload], { type: 'application/json' });
      navigator.sendBeacon('/api/analytics', blob);
    } else {
      fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }
  } catch {
    // ignore network errors
  }
}

export function savePreFilledEmail(email: string) {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(PREFILL_EMAIL_KEY, email.trim());
  } catch {}
}

export function consumePreFilledEmail(): string {
  if (typeof window === 'undefined') return '';
  try {
    const val = sessionStorage.getItem(PREFILL_EMAIL_KEY) || '';
    if (val) sessionStorage.removeItem(PREFILL_EMAIL_KEY);
    return val;
  } catch {
    return '';
  }
}
