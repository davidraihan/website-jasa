import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { NextResponse, connection } from 'next/server';
import {
  ADMIN_SESSION_TTL_MS,
  safeEqualText,
  signAdminToken,
  verifyAdminToken,
} from '@/lib/admin-token';
import { isSameOriginRequest, isStrongAdminSecret, logSecurityEvent } from '@/lib/security';

export const ADMIN_COOKIE_NAME = 'nw_admin_session';

function getAdminConfig() {
  const isProd = process.env.NODE_ENV === 'production';
  const email = (process.env.ADMIN_EMAIL ?? 'admin@nextweb.id').trim().toLowerCase();
  const rawPassword = process.env.ADMIN_PASSWORD ?? (!isProd ? 'janganyadekya123' : '');
  const password =
    isProd && rawPassword === 'janganyadekya123' ? '' : rawPassword;

  const rawSecret =
    process.env.ADMIN_SESSION_SECRET ??
    (!isProd ? 'fdbc5bd3e53cead3d2077c671c3193a876a2d84dfe30855b50f2e07e04430f98' : '');
  const secret = isProd && !isStrongAdminSecret(rawSecret) ? '' : rawSecret;

  if (isProd && (!password || !secret)) {
    logSecurityEvent('admin_config_invalid', {
      hasPassword: Boolean(password),
      hasStrongSecret: Boolean(secret),
    });
  }

  return { email, password, secret };
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const cfg = getAdminConfig();
  if (!cfg.password || !cfg.secret) return false;
  return (
    safeEqualText(email.trim().toLowerCase(), cfg.email) &&
    safeEqualText(password, cfg.password)
  );
}

export async function createAdminSession(email: string): Promise<void> {
  const { secret } = getAdminConfig();
  if (!secret) throw new Error('ADMIN_SESSION_SECRET belum dikonfigurasi.');

  const exp = Date.now() + ADMIN_SESSION_TTL_MS;
  const token = signAdminToken({ email: email.trim().toLowerCase(), exp }, secret);

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    secure: process.env.NODE_ENV === 'production',
    expires: new Date(exp),
  });
}

export async function deleteAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
}

export async function getAdminSession(): Promise<{ email: string } | null> {
  const cookieStore = await cookies();
  const { secret, email } = getAdminConfig();
  if (!secret) return null;

  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return null;

  const payload = verifyAdminToken(token, secret);
  if (!payload || !safeEqualText(payload.email, email)) return null;
  return { email: payload.email };
}

export async function requireAdmin(): Promise<{ email: string }> {
  await connection();
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/masuk');
  }
  return session;
}

export async function requireAdminApi(
  request?: Request,
): Promise<{ session: { email: string }; error?: never } | { session?: never; error: NextResponse }> {
  if (request && request.method !== 'GET' && request.method !== 'HEAD' && !isSameOriginRequest(request)) {
    logSecurityEvent('csrf_origin_rejected', { route: new URL(request.url).pathname });
    return {
      error: NextResponse.json({ ok: false, message: 'Permintaan lintas origin ditolak.' }, { status: 403 }),
    };
  }

  const session = await getAdminSession();
  if (!session) {
    return {
      error: NextResponse.json({ ok: false, message: 'Akses admin diperlukan.' }, { status: 401 }),
    };
  }
  return { session };
}
