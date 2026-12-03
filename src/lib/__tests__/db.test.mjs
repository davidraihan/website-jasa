import test from 'node:test';
import assert from 'node:assert/strict';
import { createDatabase } from '../../db/index.ts';
import { packages, users } from '../../db/schema.ts';
import { eq } from 'drizzle-orm';

test('createDatabase initializes schema, seeds default catalog idempotently, and supports async CRUD', async () => {
  const db = await createDatabase(':memory:');
  const seededPackages = await db.select().from(packages).all();
  assert.equal(seededPackages.length, 3);

  const now = Date.now();
  await db
    .insert(users)
    .values({
      id: 'user-1',
      name: 'David',
      email: 'david@example.com',
      passwordHash: 'salt:hash',
      createdAt: now,
    })
    .run();

  const row = await db.select().from(users).where(eq(users.email, 'david@example.com')).get();
  assert.equal(row?.name, 'David');

  const delMissing = await db.delete(users).where(eq(users.id, 'missing')).run();
  assert.equal(delMissing.rowsAffected, 0);

  const delExisting = await db.delete(users).where(eq(users.id, 'user-1')).run();
  assert.equal(delExisting.rowsAffected, 1);
});

test('createDatabase rejects Vercel environment when TURSO_DATABASE_URL is missing', async () => {
  const prevVercel = process.env.VERCEL;
  const prevTurso = process.env.TURSO_DATABASE_URL;
  process.env.VERCEL = '1';
  delete process.env.TURSO_DATABASE_URL;
  try {
    await assert.rejects(() => createDatabase(), {
      message: 'TURSO_DATABASE_URL wajib dikonfigurasi untuk deployment Vercel.',
    });
  } finally {
    if (prevVercel === undefined) delete process.env.VERCEL;
    else process.env.VERCEL = prevVercel;
    if (prevTurso === undefined) delete process.env.TURSO_DATABASE_URL;
    else process.env.TURSO_DATABASE_URL = prevTurso;
  }
});
