import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { getDb } from '@/db';
import { users } from '@/db/schema';
import { createSession } from '@/lib/auth';
import { hashPassword } from '@/lib/password';
import { enforceRateLimit } from '@/lib/rate-limit';
import { getClientIp, rejectCrossOrigin } from '@/lib/security';
import { registerSchema } from '@/lib/validations/auth';

export async function POST(request: Request) {
  const originRejection = rejectCrossOrigin(request, '/api/auth/register');
  if (originRejection) return originRejection;

  const ip = getClientIp(request);
  const ipLimited = ip ? enforceRateLimit(`register:ip:${ip}`) : null;
  if (ipLimited) return ipLimited;

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: 'Format data tidak valid.' }, { status: 400 });
  }

  const parsed = registerSchema.safeParse(json);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? 'Data pendaftaran belum benar.';
    return NextResponse.json({ ok: false, message: firstIssue }, { status: 422 });
  }

  const { name, email, password } = parsed.data;
  if (!ip) {
    const emailLimited = enforceRateLimit(`register:email:${email}`);
    if (emailLimited) return emailLimited;
  }
  const db = await getDb();

  const existing = await db.select({ id: users.id }).from(users).where(eq(users.email, email)).get();
  if (existing) {
    return NextResponse.json(
      { ok: false, message: 'Email sudah terdaftar. Silakan masuk.' },
      { status: 409 },
    );
  }

  const id = randomUUID();
  try {
    await db
      .insert(users)
      .values({
        id,
        name,
        email,
        passwordHash: hashPassword(password),
        createdAt: Date.now(),
      })
      .run();
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Email sudah terdaftar. Silakan masuk.' },
      { status: 409 },
    );
  }

  await createSession(id);
  return NextResponse.json({ ok: true, user: { id, name, email } }, { status: 201 });
}
