import crypto from 'crypto';
import { NextRequest } from 'next/server';

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();
const ipEnrichCache = new Map<
  string,
  { isp: string; org: string; asn: string; postalCode?: string; city?: string; region?: string; country?: string; latitude?: number; longitude?: number; timezone?: string; expiresAt: number }
>();

const BOT_UA_REGEX =
  /bot\b|crawl|spider|slurp|mediapartners|bingpreview|facebookexternalhit|telegrambot|twitterbot|linkedinbot|headlesschrome|phantomjs|puppeteer|playwright|python-requests|curl\/|wget\/|axios\/|postmanruntime|whatsapp\/\d.*preview/i;

function safeDecode(val: string | null): string {
  if (!val) return '';
  try {
    return decodeURIComponent(val);
  } catch {
    return val;
  }
}

function parseOptionalNumber(val: string | null): number | undefined {
  if (!val) return undefined;
  const n = Number(val);
  return Number.isFinite(n) ? n : undefined;
}

function isPrivateOrLocalIp(ip: string): boolean {
  if (!ip) return true;
  if (ip === '0.0.0.0' || ip === '127.0.0.1' || ip === '::1' || ip.startsWith('::ffff:127.')) {
    return true;
  }
  if (ip.startsWith('10.') || ip.startsWith('192.168.') || ip.startsWith('169.254.')) {
    return true;
  }
  const match172 = ip.match(/^172\.(\d+)\./);
  if (match172) {
    const second = Number(match172[1]);
    if (second >= 16 && second <= 31) return true;
  }
  if (ip.startsWith('fc') || ip.startsWith('fd') || ip.startsWith('fe80:')) {
    return true;
  }
  return false;
}

export async function lookupIpIntelligence(ip: string) {
  if (isPrivateOrLocalIp(ip)) return null;
  const cacheKey = hashIp(ip);
  const cached = ipEnrichCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached;
  }

  // Prune cache if it grows large
  if (ipEnrichCache.size > 500) {
    const now = Date.now();
    for (const [k, v] of ipEnrichCache.entries()) {
      if (v.expiresAt <= now) ipEnrichCache.delete(k);
    }
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 2500);
  try {
    const token = (process.env.IPINFO_TOKEN || '').trim();
    const url = token
      ? `https://ipinfo.io/${encodeURIComponent(ip)}/json?token=${encodeURIComponent(token)}`
      : `https://ipapi.co/${encodeURIComponent(ip)}/json/`;
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const data: any = await res.json();
    if (data?.error || data?.bogon) return null;

    let latitude: number | undefined;
    let longitude: number | undefined;
    if (typeof data.loc === 'string' && data.loc.includes(',')) {
      const [latStr, lngStr] = data.loc.split(',');
      latitude = parseOptionalNumber(latStr);
      longitude = parseOptionalNumber(lngStr);
    } else {
      latitude = parseOptionalNumber(data.latitude != null ? String(data.latitude) : null);
      longitude = parseOptionalNumber(data.longitude != null ? String(data.longitude) : null);
    }

    const orgRaw = typeof data.org === 'string' ? data.org.trim() : '';
    const asnMatch = orgRaw.match(/^(AS\d+)\s*(.*)$/i);
    const asn = typeof data.asn === 'string' ? data.asn.trim() : asnMatch ? asnMatch[1] : '';
    const isp = asnMatch && asnMatch[2] ? asnMatch[2].trim() : orgRaw;

    const result = {
      isp,
      org: orgRaw,
      asn,
      postalCode: typeof data.postal === 'string' ? data.postal.trim() : '',
      city: typeof data.city === 'string' ? data.city.trim() : '',
      region:
        typeof data.region_code === 'string'
          ? data.region_code.trim()
          : typeof data.region === 'string'
          ? data.region.trim()
          : '',
      country:
        typeof data.country_code === 'string'
          ? data.country_code.trim()
          : typeof data.country === 'string'
          ? data.country.trim()
          : '',
      latitude,
      longitude,
      timezone: typeof data.timezone === 'string' ? data.timezone.trim() : '',
      expiresAt: Date.now() + 6 * 60 * 60 * 1000, // 6 hours
    };
    ipEnrichCache.set(cacheKey, result);
    return result;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export function isBotUserAgent(ua: string): boolean {
  if (!ua || ua.trim().length < 8) return true;
  return BOT_UA_REGEX.test(ua);
}

export function parseUserAgent(ua: string): {
  type: 'desktop' | 'mobile' | 'tablet' | 'bot' | 'unknown';
  browser: string;
  browserVersion: string;
  os: string;
  osVersion: string;
} {
  if (!ua) {
    return {
      type: 'unknown',
      browser: 'Unknown',
      browserVersion: '',
      os: 'Unknown',
      osVersion: '',
    };
  }
  if (isBotUserAgent(ua)) {
    return { type: 'bot', browser: 'Bot', browserVersion: '', os: 'Bot', osVersion: '' };
  }

  let type: 'desktop' | 'mobile' | 'tablet' = 'desktop';
  if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/i.test(ua)) {
    type = 'tablet';
  } else if (/mobile|iphone|ipod|android|blackberry|opera mini|iemobile/i.test(ua)) {
    type = 'mobile';
  }

  let browser = 'Other';
  let browserVersion = '';
  const edgeMatch = ua.match(/edg\/([\d.]+)/i);
  const oprMatch = ua.match(/(?:opr|opera)\/([\d.]+)/i);
  const chromeMatch = ua.match(/(?:chrome|crios)\/([\d.]+)/i);
  const safariMatch = ua.match(/version\/([\d.]+).*safari/i);
  const firefoxMatch = ua.match(/(?:firefox|fxios)\/([\d.]+)/i);

  if (edgeMatch) {
    browser = 'Edge';
    browserVersion = edgeMatch[1];
  } else if (oprMatch) {
    browser = 'Opera';
    browserVersion = oprMatch[1];
  } else if (chromeMatch) {
    browser = 'Chrome';
    browserVersion = chromeMatch[1];
  } else if (/safari/i.test(ua) && !/chrome|crios/i.test(ua)) {
    browser = 'Safari';
    browserVersion = safariMatch ? safariMatch[1] : '';
  } else if (firefoxMatch) {
    browser = 'Firefox';
    browserVersion = firefoxMatch[1];
  }

  let os = 'Other';
  let osVersion = '';
  const winMatch = ua.match(/windows nt ([\d.]+)/i);
  const iosMatch = ua.match(/os ([\d_]+) like mac os x/i);
  const macMatch = ua.match(/mac os x ([\d_]+)/i);
  const androidMatch = ua.match(/android ([\d.]+)/i);

  if (winMatch) {
    os = 'Windows';
    const ntMap: Record<string, string> = {
      '10.0': '10/11',
      '6.3': '8.1',
      '6.2': '8',
      '6.1': '7',
    };
    osVersion = ntMap[winMatch[1]] || winMatch[1];
  } else if (/iphone|ipad|ipod/i.test(ua)) {
    os = 'iOS';
    osVersion = iosMatch ? iosMatch[1].replace(/_/g, '.') : '';
  } else if (macMatch) {
    os = 'macOS';
    osVersion = macMatch[1].replace(/_/g, '.');
  } else if (androidMatch) {
    os = 'Android';
    osVersion = androidMatch[1];
  } else if (/linux/i.test(ua)) {
    os = 'Linux';
  }

  return { type, browser, browserVersion, os, osVersion };
}

export function extractClientIp(req: Request | NextRequest): string {
  const headers = req.headers;
  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return (
    headers.get('x-real-ip') ||
    headers.get('cf-connecting-ip') ||
    '0.0.0.0'
  ).trim();
}

export function maskIp(ip: string): string {
  if (!ip) return '';
  if (ip.includes('.')) {
    const parts = ip.split('.');
    if (parts.length === 4) {
      return `${parts[0]}.${parts[1]}.${parts[2]}.xxx`;
    }
  }
  if (ip.includes(':')) {
    const parts = ip.split(':');
    return `${parts.slice(0, 3).join(':')}:xxxx`;
  }
  return 'xxx';
}

export function hashIp(ip: string): string {
  if (!ip) return '';
  return crypto.createHash('sha256').update(ip).digest('hex').slice(0, 24);
}

export function extractClientContext(req: Request | NextRequest) {
  const ua = req.headers.get('user-agent') || '';
  const ip = extractClientIp(req);
  const parsedUa = parseUserAgent(ua);

  const country = safeDecode(
    req.headers.get('x-vercel-ip-country') || req.headers.get('cf-ipcountry')
  );
  const region = safeDecode(req.headers.get('x-vercel-ip-country-region'));
  const city = safeDecode(req.headers.get('x-vercel-ip-city'));
  const postalCode = safeDecode(
    req.headers.get('x-vercel-ip-postal-code') || req.headers.get('cf-postal-code')
  );
  const latitude = parseOptionalNumber(
    req.headers.get('x-vercel-ip-latitude') || req.headers.get('cf-iplatitude')
  );
  const longitude = parseOptionalNumber(
    req.headers.get('x-vercel-ip-longitude') || req.headers.get('cf-iplongitude')
  );
  const ipTimezone = safeDecode(
    req.headers.get('x-vercel-ip-timezone') || req.headers.get('cf-timezone')
  );
  const asnRaw = safeDecode(req.headers.get('x-vercel-ip-as-number'));
  const asn = asnRaw ? (asnRaw.startsWith('AS') ? asnRaw : `AS${asnRaw}`) : '';

  return {
    isBot: parsedUa.type === 'bot',
    device: {
      type: parsedUa.type,
      browser: parsedUa.browser,
      browserVersion: parsedUa.browserVersion,
      os: parsedUa.os,
      osVersion: parsedUa.osVersion,
    },
    geo: {
      ip: isPrivateOrLocalIp(ip) ? ip : ip,
      ipMasked: maskIp(ip),
      ipHash: hashIp(ip),
      country,
      region,
      city,
      postalCode,
      latitude,
      longitude,
      ipTimezone,
      asn,
      isp: '',
      org: '',
    },
  };
}

export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): boolean {
  const now = Date.now();
  if (rateLimitStore.size > 2000) {
    for (const [k, v] of rateLimitStore.entries()) {
      if (now > v.resetAt) rateLimitStore.delete(k);
    }
  }

  const entry = rateLimitStore.get(key);
  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) {
    return false;
  }
  entry.count += 1;
  return true;
}

export function normalizeMobile(mobile?: string): string {
  if (!mobile) return '';
  const digits = mobile.replace(/\D/g, '');
  if (digits.length > 10) {
    return digits.slice(-10);
  }
  return digits;
}

export function inferServiceInterest(
  pagePath = '',
  formSource = '',
  selectedIndustry = ''
): string {
  if (selectedIndustry) return selectedIndustry;
  const path = (pagePath || '').toLowerCase();
  const src = (formSource || '').toLowerCase();

  if (path.includes('/career') || src.includes('career') || src.includes('apply')) {
    return 'Careers';
  }
  if (path.includes('/dojo-2-0') || src.includes('dojo 2.0')) {
    return 'DOJO 2.0';
  }
  if (path.includes('/dojo-training-center') || path.includes('/mini-dojo') || src.includes('dojo')) {
    return 'DOJO Training Center';
  }
  if (path.includes('/automated-guided-vehicle') || path.includes('/agv') || path.includes('/amr')) {
    return 'AGV / AMR Automation';
  }
  if (path.includes('/plant-layout-design')) {
    return 'Plant Layout Design';
  }
  if (path.includes('/digitization') || path.includes('/smart-factory')) {
    return 'Digitization & Smart Factory';
  }
  if (path.includes('/iso-')) {
    return 'ISO Consulting';
  }
  if (path.includes('/energy-audit')) {
    return 'Energy Audit & Cost Reduction';
  }
  if (path.includes('/corporate-training-companies')) {
    return 'Corporate Training';
  }
  if (
    path.includes('/manufacturing-operational-excellence') ||
    path.includes('/tpm-') ||
    path.includes('/tqm-') ||
    path.includes('/lean-') ||
    path.includes('/visual-management')
  ) {
    return 'Manufacturing Excellence';
  }
  return 'General Inquiry';
}
