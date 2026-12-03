import { NextResponse } from 'next/server';
import { desc, eq } from 'drizzle-orm';
import { z } from 'zod';
import { getDb } from '@/db';
import { orders } from '@/db/schema';
import { requireAdminApi } from '@/lib/admin-auth';
import { logSecurityEvent } from '@/lib/security';

const updateOrderSchema = z.object({
  id: z.string().min(1).max(100),
  status: z.enum(['pending', 'processing', 'completed', 'cancelled']),
  adminNote: z.string().trim().max(500).default(''),
});

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const db = await getDb();
  const rows = await db.select().from(orders).orderBy(desc(orders.createdAt)).all();
  return NextResponse.json({ ok: true, orders: rows });
}

export async function PATCH(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: 'Format data tidak valid.' }, { status: 400 });
  }

  const parsed = updateOrderSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: 'Data pembaruan pesanan tidak valid.' }, { status: 422 });
  }

  const { id, status, adminNote } = parsed.data;
  const db = await getDb();
  const existing = await db.select({ id: orders.id }).from(orders).where(eq(orders.id, id)).get();
  if (!existing) {
    return NextResponse.json({ ok: false, message: 'Pesanan tidak ditemukan.' }, { status: 404 });
  }

  const updatedAt = Date.now();
  await db
    .update(orders)
    .set({ status, adminNote, updatedAt })
    .where(eq(orders.id, id))
    .run();

  logSecurityEvent('admin_mutation', { resource: 'order', action: 'update', status });
  return NextResponse.json({ ok: true, updatedAt });
}
