import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { getDb } from '@/db';
import { consultations } from '@/db/schema';
import { requireAdminApi } from '@/lib/admin-auth';
import { logSecurityEvent } from '@/lib/security';

const updateConsultationSchema = z.object({
  id: z.string().min(1).max(100),
  status: z.enum(['new', 'reviewed', 'archived']),
});

export async function PATCH(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: 'Format data tidak valid.' }, { status: 400 });
  }

  const parsed = updateConsultationSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: 'Status konsultasi tidak valid.' }, { status: 422 });
  }

  const db = await getDb();
  const existing = await db
    .select({ id: consultations.id })
    .from(consultations)
    .where(eq(consultations.id, parsed.data.id))
    .get();
  if (!existing) {
    return NextResponse.json({ ok: false, message: 'Konsultasi tidak ditemukan.' }, { status: 404 });
  }

  await db
    .update(consultations)
    .set({ status: parsed.data.status })
    .where(eq(consultations.id, parsed.data.id))
    .run();

  logSecurityEvent('admin_mutation', { resource: 'consultation', action: 'update', status: parsed.data.status });
  return NextResponse.json({ ok: true });
}
