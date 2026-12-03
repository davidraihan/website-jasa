import { randomUUID } from 'node:crypto';
import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { getDb } from '@/db';
import { addons } from '@/db/schema';
import { requireAdminApi } from '@/lib/admin-auth';
import { logSecurityEvent } from '@/lib/security';
import { SITE_CONTENT_TAG } from '@/lib/store-data';

const addonCreateSchema = z.object({
  label: z.string().trim().min(2).max(100),
  price: z.string().trim().min(2).max(60),
  note: z.string().trim().min(2).max(200),
});

const addonUpdateSchema = addonCreateSchema.extend({
  id: z.string().trim().min(1).max(100),
});

const addonDeleteSchema = z.object({
  id: z.string().trim().min(1).max(100),
});

function invalidate() {
  revalidateTag(SITE_CONTENT_TAG, { expire: 0 });
  revalidatePath('/paket-harga');
  revalidatePath('/pesan');
}

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  const parsed = addonCreateSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: 'Data add-on belum lengkap.' }, { status: 422 });
  }

  const db = await getDb();
  const count = (await db.select({ id: addons.id }).from(addons).all()).length;
  const id = randomUUID();
  await db
    .insert(addons)
    .values({ id, ...parsed.data, sortOrder: count })
    .run();

  invalidate();
  logSecurityEvent('admin_mutation', { resource: 'addon', action: 'create' });
  return NextResponse.json({ ok: true, id }, { status: 201 });
}

export async function PUT(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  const parsed = addonUpdateSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: 'Data add-on tidak valid.' }, { status: 422 });
  }

  const { id, ...rest } = parsed.data;
  const db = await getDb();
  const result = await db.update(addons).set(rest).where(eq(addons.id, id)).run();
  if (result.rowsAffected === 0) {
    return NextResponse.json({ ok: false, message: 'Add-on tidak ditemukan.' }, { status: 404 });
  }
  invalidate();
  logSecurityEvent('admin_mutation', { resource: 'addon', action: 'update' });
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  const parsed = addonDeleteSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: 'ID add-on diperlukan.' }, { status: 422 });
  }

  const db = await getDb();
  const result = await db.delete(addons).where(eq(addons.id, parsed.data.id)).run();
  if (result.rowsAffected === 0) {
    return NextResponse.json({ ok: false, message: 'Add-on tidak ditemukan.' }, { status: 404 });
  }
  invalidate();
  logSecurityEvent('admin_mutation', { resource: 'addon', action: 'delete' });
  return NextResponse.json({ ok: true });
}
