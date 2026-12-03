import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { getDb } from '@/db';
import { discountClaims } from '@/db/schema';
import { getCurrentAuth } from '@/lib/auth';
import { generateVoucherCode } from '@/lib/discounts';
import { enforceRateLimit } from '@/lib/rate-limit';
import { getClientIp, rejectCrossOrigin } from '@/lib/security';
import { getPromoSettings } from '@/lib/store-data';

export async function POST(request: Request) {
  const originRejection = rejectCrossOrigin(request, '/api/discounts/claim');
  if (originRejection) return originRejection;

  const ip = getClientIp(request);
  const ipLimited = ip ? enforceRateLimit(`claim:ip:${ip}`) : null;
  if (ipLimited) return ipLimited;

  const auth = await getCurrentAuth();
  if (!auth) {
    return NextResponse.json(
      { ok: false, message: 'Silakan masuk terlebih dahulu untuk klaim diskon.' },
      { status: 401 },
    );
  }

  const userLimited = enforceRateLimit(`claim:user:${auth.user.id}`);
  if (userLimited) return userLimited;

  const promo = await getPromoSettings();
  if (!promo.enabled) {
    return NextResponse.json(
      { ok: false, message: 'Program promo diskon sedang ditutup sementara.' },
      { status: 403 },
    );
  }

  if (auth.claim) {
    return NextResponse.json(
      { ok: false, message: 'Diskon sudah pernah diklaim untuk akun ini.' },
      { status: 409 },
    );
  }

  const claimedAt = Date.now();
  const expiresAt = claimedAt + promo.durationDays * 24 * 60 * 60 * 1000;
  const code = generateVoucherCode();

  try {
    const db = await getDb();
    await db
      .insert(discountClaims)
      .values({
        id: randomUUID(),
        userId: auth.user.id,
        code,
        claimedAt,
        expiresAt,
      })
      .run();
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Diskon sudah pernah diklaim untuk akun ini.' },
      { status: 409 },
    );
  }

  return NextResponse.json(
    { ok: true, claim: { code, claimedAt, expiresAt } },
    { status: 201 },
  );
}
