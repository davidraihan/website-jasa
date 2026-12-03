const ADMIN_PLACEHOLDER_SECRETS = new Set([
  'ganti-dengan-secret-acak-minimal-32-karakter',
  'dev-nextweb-admin-secret-key-change-me',
]);

export function sanitizeNextPath(raw?: string | string[], fallback = '/paket-harga'): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (
    !value ||
    !value.startsWith('/') ||
    value.startsWith('//') ||
    value.includes('\\') ||
    /[\x00-\x1F\x7F]/.test(value) ||
    /%2f|%5c/i.test(value)
  ) {
    return fallback;
  }

  try {
    const parsed = new URL(value, 'http://localhost');
    if (parsed.origin !== 'http://localhost' || !parsed.pathname.startsWith('/') || parsed.pathname.startsWith('//')) {
      return fallback;
    }
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return fallback;
  }
}

export function getClientIp(request: Request): string | null {
  const vercelIp = request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim();
  if (vercelIp) return vercelIp;

  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;

  const xff = request.headers.get('x-forwarded-for');
  if (xff) {
    const parts = xff
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean);
    return parts[parts.length - 1] ?? null;
  }

  return null;
}

export function isSameOriginRequest(request: Request): boolean {
  const secFetchSite = request.headers.get('sec-fetch-site')?.trim().toLowerCase();
  if (secFetchSite === 'cross-site') return false;

  const origin = request.headers.get('origin')?.trim();
  if (!origin) return true;
  if (origin === 'null') return false;

  try {
    const originHost = new URL(origin).host.toLowerCase();
    const expectedHost = (
      request.headers.get('x-forwarded-host')?.split(',')[0] ??
      request.headers.get('host') ??
      new URL(request.url).host
    )
      .trim()
      .toLowerCase();
    return Boolean(expectedHost) && originHost === expectedHost;
  } catch {
    return false;
  }
}

export function rejectCrossOrigin(request: Request, route: string): Response | null {
  if (isSameOriginRequest(request)) return null;
  logSecurityEvent('csrf_origin_rejected', { route });
  return Response.json(
    { ok: false, message: 'Permintaan lintas origin ditolak.' },
    { status: 403 },
  );
}

export function escapeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

export function isStrongAdminSecret(secret: string): boolean {
  const trimmed = secret.trim();
  if (trimmed.length < 32) return false;
  return !ADMIN_PLACEHOLDER_SECRETS.has(trimmed);
}

export function logSecurityEvent(
  event: string,
  meta: Record<string, string | number | boolean | null | undefined> = {},
): void {
  console.warn(JSON.stringify({ ts: new Date().toISOString(), event, ...meta }));
}
