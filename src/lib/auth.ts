import { randomBytes } from 'node:crypto';
import { cookies } from 'next/headers';
import { eq } from 'drizzle-orm';
import { getDb } from '@/db';
import { discountClaims, sessions, users } from '@/db/schema';
import { hashSessionToken } from '@/lib/password';
import type { DiscountClaimView } from '@/lib/discounts';

export const SESSION_COOKIE_NAME = 'nw_session';
const SESSION_DURATION_MS = 30 * 24 * 60 * 60 * 1000;

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface AuthSession {
  user: AuthUser;
  claim: DiscountClaimView | null;
}

export async function createSession(userId: string): Promise<void> {
  const token = randomBytes(32).toString('hex');
  const tokenHash = hashSessionToken(token);
  const expiresAt = Date.now() + SESSION_DURATION_MS;

  const db = await getDb();
  await db.insert(sessions).values({ tokenHash, userId, expiresAt }).run();

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    secure: process.env.NODE_ENV === 'production',
    expires: new Date(expiresAt),
  });
}

export async function deleteCurrentSession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (token) {
    const db = await getDb();
    await db.delete(sessions).where(eq(sessions.tokenHash, hashSessionToken(token))).run();
  }
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function getCurrentAuth(): Promise<AuthSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  const tokenHash = hashSessionToken(token);
  const db = await getDb();

  const row = await db
    .select({
      userId: users.id,
      name: users.name,
      email: users.email,
      sessionExpiresAt: sessions.expiresAt,
    })
    .from(sessions)
    .innerJoin(users, eq(sessions.userId, users.id))
    .where(eq(sessions.tokenHash, tokenHash))
    .get();

  if (!row || row.sessionExpiresAt <= Date.now()) {
    if (row) await db.delete(sessions).where(eq(sessions.tokenHash, tokenHash)).run();
    return null;
  }

  const claimRow = await db
    .select({
      code: discountClaims.code,
      claimedAt: discountClaims.claimedAt,
      expiresAt: discountClaims.expiresAt,
    })
    .from(discountClaims)
    .where(eq(discountClaims.userId, row.userId))
    .get();

  return {
    user: { id: row.userId, name: row.name, email: row.email },
    claim: claimRow ?? null,
  };
}
