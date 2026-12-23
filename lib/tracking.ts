'use client';

const VISITOR_KEY = 'tetra_vid';
const SESSION_KEY = 'tetra_sid';
const SESSION_TS_KEY = 'tetra_sid_ts';
const ATTR_KEY = 'tetra_attr';
const JOURNEY_KEY = 'tetra_journey';
const PREFILL_EMAIL_KEY = 'tetra_prefill_email';
const SESSION_IDLE_MS = 30 * 60 * 1000; // 30 minutes

export function isExcludedTrackingPath(path: string): boolean {
  if (!path) return true;
  const lower = path.toLowerCase();
  if (lower === '/dashboard' || lower.startsWith('/dashboard/')) return true;
  if (lower === '/admin' || lower.startsWith('/admin/')) return true;
  if (typeof document !== 'undefined') {
    if (document.querySelector('[data-not-found="true"]')) return true;
  }
  return false;
}

// Module-level live engagement state so form submissions capture up-to-the-second metrics
let liveState = {
  path: '',
  activeStartMs: 0,
  maxScrollPct: 0,
};

// Cached high-entropy UA client hints (populated asynchronously on Chromium browsers)
let highEntropyCache: {
  osVersion?: string;
  architecture?: string;
  model?: string;
  platform?: string;
  browserVersion?: string;
} = {};
let highEntropyRequested = false;

export function warmHighEntropyHints() {
  if (typeof window === 'undefined' || highEntropyRequested) return;
  highEntropyRequested = true;
  try {
    const uad = (navigator as any).userAgentData;
    if (uad && typeof uad.getHighEntropyValues === 'function') {
      uad
        .getHighEntropyValues([
          'platform',
          'platformVersion',
          'architecture',
          'model',
          'fullVersionList',
        ])
        .then((vals: any) => {
          let osVersion = vals.platformVersion || '';
          // On Windows, major platformVersion >= 13 maps to Windows 11
          if (vals.platform === 'Windows' && osVersion) {
            const major = parseInt(String(osVersion).split('.')[0], 10);
            if (major >= 13) osVersion = '11';
            else if (major > 0) osVersion = '10';
          }
          let browserVersion = '';
          if (Array.isArray(vals.fullVersionList)) {
            const preferred = vals.fullVersionList.find((b: any) =>
              /chrome|edge|opera|brave/i.test(b?.brand || '')
            );
            browserVersion = preferred?.version || '';
          }
          highEntropyCache = {
            platform: vals.platform || '',
            osVersion,
            architecture: vals.architecture || '',
            model: vals.model || '',
            browserVersion,
          };
        })
        .catch(() => {});
    }
  } catch {
    // ignore unsupported browsers
  }
}

function collectDeviceDetails() {
  if (typeof window === 'undefined') return {};
  warmHighEntropyHints();
  const nav = navigator as any;
  const prefersDark =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let timezone = '';
  try {
    timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {}

  return {
    screenWidth: window.innerWidth,
    screenHeight: window.innerHeight,
    physicalScreenWidth: window.screen?.width,
    physicalScreenHeight: window.screen?.height,
    pixelRatio: Number(window.devicePixelRatio || 1),
    colorDepth: window.screen?.colorDepth,
    cpuCores: typeof nav.hardwareConcurrency === 'number' ? nav.hardwareConcurrency : undefined,
    deviceMemoryGb: typeof nav.deviceMemory === 'number' ? nav.deviceMemory : undefined,
    maxTouchPoints: typeof nav.maxTouchPoints === 'number' ? nav.maxTouchPoints : 0,
    colorScheme: prefersDark ? 'dark' : 'light',
    reducedMotion: prefersReducedMotion,
    cookiesEnabled: typeof nav.cookieEnabled === 'boolean' ? nav.cookieEnabled : undefined,
    doNotTrack: String(nav.doNotTrack || ''),
    language: nav.language || '',
    languages: Array.isArray(nav.languages) ? nav.languages.slice(0, 5) : [],
    timezone,
    timezoneOffsetMin: new Date().getTimezoneOffset(),
    platform: highEntropyCache.platform || nav.platform || '',
    osVersion: highEntropyCache.osVersion || '',
    architecture: highEntropyCache.architecture || '',
    model: highEntropyCache.model || '',
    browserVersion: highEntropyCache.browserVersion || '',
  };
}

function collectNetworkDetails() {
  if (typeof window === 'undefined') return {};
  const conn = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
  if (!conn) return {};
  return {
    type: typeof conn.type === 'string' ? conn.type : '',
    effectiveType: typeof conn.effectiveType === 'string' ? conn.effectiveType : '',
    downlinkMbps: typeof conn.downlink === 'number' ? conn.downlink : undefined,
    rttMs: typeof conn.rtt === 'number' ? conn.rtt : undefined,
    saveData: typeof conn.saveData === 'boolean' ? conn.saveData : undefined,
  };
}

function generateId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function getExternalReferrer(): string {
  if (typeof window === 'undefined' || !document.referrer) return '';
  try {
    const refOrigin = new URL(document.referrer).origin;
    if (refOrigin === window.location.origin) return '';
    return document.referrer;
  } catch {
    return '';
  }
}

export function setLiveEngagementState(path: string, activeStartMs: number, maxScrollPct: number) {
  liveState = { path, activeStartMs, maxScrollPct };
}

export function updateLiveMaxScroll(pct: number) {
  if (pct > liveState.maxScrollPct) {
    liveState.maxScrollPct = pct;
  }
}

export function snapshotCurrentPageEngagement() {
  if (typeof window === 'undefined' || isExcludedTrackingPath(liveState.path)) {
    return;
  }
  const now = Date.now();
  const deltaSec =
    liveState.activeStartMs > 0 && document.visibilityState === 'visible'
      ? Math.max(0, Math.round((now - liveState.activeStartMs) / 1000))
      : 0;
  if (deltaSec > 0) liveState.activeStartMs = now;
  updateJourneyPage(liveState.path, document.title || '', deltaSec, liveState.maxScrollPct);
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
      // Clear stale journey and attribution when a session rotates
      sessionStorage.removeItem(JOURNEY_KEY);
      sessionStorage.removeItem(ATTR_KEY);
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
    const params = new URLSearchParams(window.location.search);
    const hasNewCampaign = Boolean(
      params.get('utm_source') || params.get('gclid') || params.get('fbclid')
    );

    const existingRaw = sessionStorage.getItem(ATTR_KEY);
    if (existingRaw && !hasNewCampaign) {
      return JSON.parse(existingRaw);
    }

    const attr = {
      landingPage: (window.location.pathname + window.location.search).slice(0, 400),
      referrer: getExternalReferrer().slice(0, 400),
      utm: {
        source: (params.get('utm_source') || '').slice(0, 120),
        medium: (params.get('utm_medium') || '').slice(0, 120),
        campaign: (params.get('utm_campaign') || '').slice(0, 120),
        term: (params.get('utm_term') || '').slice(0, 120),
        content: (params.get('utm_content') || '').slice(0, 120),
        gclid: (params.get('gclid') || '').slice(0, 180),
        fbclid: (params.get('fbclid') || '').slice(0, 180),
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
    const safeTitle = (title || '').slice(0, 80);
    const safePath = (path || '/').slice(0, 300);
    const last = journey[journey.length - 1];
    if (last && last.path === safePath) {
      last.durationSec = (last.durationSec || 0) + Math.max(0, durationDeltaSec);
      last.scrollDepthPct = Math.max(last.scrollDepthPct || 0, Math.min(100, scrollDepthPct));
      if (safeTitle) last.title = safeTitle;
    } else {
      journey.push({
        path: safePath,
        title: safeTitle,
        enteredAt: new Date().toISOString(),
        durationSec: Math.max(0, durationDeltaSec),
        scrollDepthPct: Math.min(100, Math.max(0, scrollDepthPct)),
      });
    }
    sessionStorage.setItem(JOURNEY_KEY, JSON.stringify(journey.slice(-20)));
  } catch {
    // ignore storage errors
  }
}

export function getTrackingContext() {
  if (typeof window === 'undefined') return {};
  const sessionId = getSessionId();
  const visitorId = getVisitorId();
  snapshotCurrentPageEngagement();
  const attr = captureInitialAttribution() || {};
  const journey = getJourney().slice(-20);
  const current = journey[journey.length - 1];

  const totalTimeOnSiteSec = journey.reduce(
    (sum: number, p: any) => sum + (p.durationSec || 0),
    0
  );

  return {
    visitorId,
    sessionId,
    landingPage: attr.landingPage || window.location.pathname,
    referrer: attr.referrer || getExternalReferrer(),
    utm: attr.utm || {},
    device: collectDeviceDetails(),
    network: collectNetworkDetails(),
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
  if (isExcludedTrackingPath(path)) return;

  const sessionId = getSessionId();
  const visitorId = getVisitorId();
  const attr = captureInitialAttribution() || {};

  const payload = JSON.stringify({
    events: [
      {
        visitorId,
        sessionId,
        eventType,
        path,
        title: (document.title || '').slice(0, 160),
        label: (details.label || '').slice(0, 200),
        metadata: details.metadata || {},
        landingPage: attr.landingPage || path,
        referrer: attr.referrer || getExternalReferrer(),
        utm: attr.utm || {},
        device: collectDeviceDetails(),
        network: collectNetworkDetails(),
      },
    ],
  });

  try {
    let sent = false;
    if (navigator.sendBeacon) {
      const blob = new Blob([payload], { type: 'application/json' });
      sent = navigator.sendBeacon('/api/analytics', blob);
    }
    if (!sent) {
      fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: payload.length < 60000,
      }).catch(() => {});
    }
  } catch {
    // ignore network errors
  }
}

export function submitNewsletterEmail(email: string, formSource: string) {
  if (typeof window === 'undefined') return Promise.resolve(null);
  const trimmed = (email || '').trim();
  if (!trimmed) return Promise.resolve(null);

  return fetch('/api/newsletter', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    keepalive: true,
    body: JSON.stringify({
      email: trimmed,
      formSource,
      pageUrl: window.location.href,
      pagePath: window.location.pathname,
      pageTitle: document.title,
      referrer: getExternalReferrer(),
      tracking: getTrackingContext(),
    }),
  }).catch(() => null);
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
