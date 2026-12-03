import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { getDb } from '@/db';
import { packages, promoSettings } from '@/db/schema';
import { requireAdminApi } from '@/lib/admin-auth';
import { logSecurityEvent } from '@/lib/security';
import { SITE_CONTENT_TAG } from '@/lib/store-data';

const promoUpdateSchema = z.object({
  enabled: z.boolean(),
  durationDays: z.number().int().min(1).max(365),
  packageDiscounts: z
    .array(
      z.object({
        id: z.enum(['basic', 'business', 'premium']),
        discountAmount: z.number().int().min(0).max(50_000_000),
      }),
    )
    .max(10)
    .optional(),
});

export async function PUT(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  const parsed = promoUpdateSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: 'Pengaturan promo tidak valid.' }, { status: 422 });
  }

  const db = await getDb();
  const now = Date.now();
  const { enabled, durationDays, packageDiscounts } = parsed.data;

  await db
    .update(promoSettings)
    .set({ enabled: enabled ? 1 : 0, durationDays, updatedAt: now })
    .where(eq(promoSettings.id, 'default'))
    .run();

  if (packageDiscounts) {
    await Promise.all(
      packageDiscounts.map((item) =>
        db
          .update(packages)
          .set({ discountAmount: item.discountAmount, updatedAt: now })
          .where(eq(packages.id, item.id))
          .run(),
      ),
    );
  }

  revalidateTag(SITE_CONTENT_TAG, { expire: 0 });
  revalidatePath('/');
  revalidatePath('/paket-harga');
  revalidatePath('/pesan');
  logSecurityEvent('admin_mutation', { resource: 'promo', action: 'update', enabled });

  return NextResponse.json({ ok: true });
}
