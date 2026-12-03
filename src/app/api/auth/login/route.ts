import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { getDb } from '@/db';
import { users } from '@/db/schema';
import { createSession } from '@/lib/auth';
import { verifyPassword } from '@/lib/password';
import { enforceRateLimit } from '@/lib/rate-limit';
import { getClientIp, logSecurityEvent, rejectCrossOrigin } from '@/lib/security';
import { loginSchema } from '@/lib/validations/auth';

export async function POST(request: Request) {
  const originRejection = rejectCrossOrigin(request, '/api/auth/login');
  if (originRejection) return originRejection;

  const ip = getClientIp(request);
  const ipLimited = ip ? enforceRateLimit(`login:ip:${ip}`) : null;
  if (ipLimited) {
    logSecurityEvent('login_rate_limited', { scope: 'ip' });
    return ipLimited;
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: 'Format data tidak valid.' }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: 'Email atau kata sandi belum lengkap.' },
      { status: 422 },
    );
  }

  const { email, password } = parsed.data;
  if (!ip) {
    const emailLimited = enforceRateLimit(`login:email:${email}`);
    if (emailLimited) {
      logSecurityEvent('login_rate_limited', { scope: 'email' });
      return emailLimited;
    }
  }

  const db = await getDb();
  const user = await db.select().from(users).where(eq(users.email, email)).get();

  if (!user || !verifyPassword(password, user.passwordHash)) {
    logSecurityEvent('login_failed', { hasIp: Boolean(ip) });
    return NextResponse.json(
      { ok: false, message: 'Email atau kata sandi salah.' },
      { status: 401 },
    );
  }

  await createSession(user.id);
  return NextResponse.json({
    ok: true,
    user: { id: user.id, name: user.name, email: user.email },
  });
}
