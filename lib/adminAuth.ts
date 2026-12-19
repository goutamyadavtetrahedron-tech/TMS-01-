import crypto from 'crypto';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

export const ADMIN_COOKIE_NAME = 'tetra_admin_session';
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

export function getConfiguredAdminCredentials() {
  const email = (
    process.env.ADMIN_EMAIL ||
    process.env.NEXT_PUBLIC_ADMIN_EMAIL ||
    ''
  ).trim();
  const password = (
    process.env.ADMIN_PASSWORD ||
    process.env.NEXT_PUBLIC_ADMIN_PASSWORD ||
    ''
  ).trim();
  return { email, password };
}

function getSessionSecret(): string {
  const explicit = (process.env.ADMIN_SESSION_SECRET || '').trim();
  if (explicit) return explicit;
  const { password } = getConfiguredAdminCredentials();
  const mongoUri = (process.env.MONGODB_URI || '').trim();
  if (process.env.NODE_ENV === 'production' && !password && !mongoUri) {
    throw new Error('ADMIN_SESSION_SECRET must be configured in production.');
  }
  const seed = `${password}:${mongoUri || 'dev-only-secret'}`;
  return crypto.createHash('sha256').update(seed).digest('hex');
}

function timingSafeEqualStr(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const configured = getConfiguredAdminCredentials();
  if (!configured.email || !configured.password) return false;
  const emailMatch =
    email.trim().toLowerCase() === configured.email.trim().toLowerCase();
  const passMatch = timingSafeEqualStr(password, configured.password);
  return emailMatch && passMatch;
}

export function signSessionToken(email: string): string {
  const payload = JSON.stringify({
    email: email.trim().toLowerCase(),
    exp: Date.now() + SESSION_TTL_MS,
  });
  const encoded = Buffer.from(payload, 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifySessionToken(
  token: string | undefined | null
): { email: string; exp: number } | null {
  if (!token || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encoded)
    .digest('base64url');

  if (!timingSafeEqualStr(sig, expectedSig)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8')
    );
    if (!parsed?.email || typeof parsed.exp !== 'number') return null;
    if (Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function requireAdminSession(
  request?: NextRequest
): Promise<{ authenticated: true; email: string } | null> {
  let token: string | undefined;
  if (request) {
    token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  } else {
    const cookieStore = await cookies();
    token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  }

  const parsed = verifySessionToken(token);
  if (!parsed) return null;
  return { authenticated: true, email: parsed.email };
}

export function unauthorizedResponse() {
  return NextResponse.json(
    { success: false, error: 'Unauthorized. Please sign in to the admin dashboard.' },
    { status: 401 }
  );
}
