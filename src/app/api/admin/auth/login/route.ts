import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createAdminSession, verifyAdminCredentials } from '@/lib/admin-auth';
import { enforceRateLimit } from '@/lib/rate-limit';
import { getClientIp, logSecurityEvent, rejectCrossOrigin } from '@/lib/security';

const adminLoginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Format email belum benar').max(254),
  password: z.string().min(1, 'Kata sandi wajib diisi').max(200),
});

export async function POST(request: Request) {
  const originRejection = rejectCrossOrigin(request, '/api/admin/auth/login');
  if (originRejection) return originRejection;

  const ip = getClientIp(request);
  const ipLimited = ip ? enforceRateLimit(`admin-login:ip:${ip}`) : null;
  if (ipLimited) {
    logSecurityEvent('admin_login_rate_limited', { scope: 'ip' });
    return ipLimited;
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: 'Format data tidak valid.' }, { status: 400 });
  }

  const parsed = adminLoginSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: 'Email atau kata sandi belum lengkap.' }, { status: 422 });
  }

  if (!ip) {
    const emailLimited = enforceRateLimit(`admin-login:email:${parsed.data.email}`);
    if (emailLimited) {
      logSecurityEvent('admin_login_rate_limited', { scope: 'email' });
      return emailLimited;
    }
  }

  if (!verifyAdminCredentials(parsed.data.email, parsed.data.password)) {
    logSecurityEvent('admin_login_failed', { hasIp: Boolean(ip) });
    return NextResponse.json({ ok: false, message: 'Kredensial admin tidak valid.' }, { status: 401 });
  }

  await createAdminSession(parsed.data.email);
  logSecurityEvent('admin_login_success', { hasIp: Boolean(ip) });
  return NextResponse.json({ ok: true, email: parsed.data.email });
}
