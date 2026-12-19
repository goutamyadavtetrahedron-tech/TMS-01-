import crypto from 'crypto';
import { NextRequest } from 'next/server';

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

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

export function isBotUserAgent(ua: string): boolean {
  if (!ua || ua.trim().length < 8) return true;
  return BOT_UA_REGEX.test(ua);
}

export function parseUserAgent(ua: string): {
  type: 'desktop' | 'mobile' | 'tablet' | 'bot' | 'unknown';
  browser: string;
  os: string;
} {
  if (!ua) return { type: 'unknown', browser: 'Unknown', os: 'Unknown' };
  if (isBotUserAgent(ua)) {
    return { type: 'bot', browser: 'Bot', os: 'Bot' };
  }

  let type: 'desktop' | 'mobile' | 'tablet' = 'desktop';
  if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/i.test(ua)) {
    type = 'tablet';
  } else if (/mobile|iphone|ipod|android|blackberry|opera mini|iemobile/i.test(ua)) {
    type = 'mobile';
  }

  let browser = 'Other';
  if (/edg\//i.test(ua)) browser = 'Edge';
  else if (/opr\//i.test(ua) || /opera/i.test(ua)) browser = 'Opera';
  else if (/chrome|crios/i.test(ua)) browser = 'Chrome';
  else if (/safari/i.test(ua) && !/chrome|crios/i.test(ua)) browser = 'Safari';
  else if (/firefox|fxios/i.test(ua)) browser = 'Firefox';

  let os = 'Other';
  if (/windows nt/i.test(ua)) os = 'Windows';
  else if (/iphone|ipad|ipod/i.test(ua)) os = 'iOS';
  else if (/mac os x/i.test(ua)) os = 'macOS';
  else if (/android/i.test(ua)) os = 'Android';
  else if (/linux/i.test(ua)) os = 'Linux';

  return { type, browser, os };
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

  return {
    isBot: parsedUa.type === 'bot',
    device: {
      type: parsedUa.type,
      browser: parsedUa.browser,
      os: parsedUa.os,
    },
    geo: {
      ipMasked: maskIp(ip),
      ipHash: hashIp(ip),
      country,
      region,
      city,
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
