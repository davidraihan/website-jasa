import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { getDb } from '@/db';
import { packages } from '@/db/schema';
import { requireAdminApi } from '@/lib/admin-auth';
import { logSecurityEvent } from '@/lib/security';
import { SITE_CONTENT_TAG } from '@/lib/store-data';

const updatePackageSchema = z.object({
  id: z.enum(['basic', 'business', 'premium']),
  name: z.string().trim().min(2).max(60),
  tagline: z.string().trim().min(4).max(180),
  price: z.number().int().min(0).max(100_000_000),
  priceNote: z.string().trim().min(2).max(140),
  featured: z.boolean(),
  highlights: z.array(z.string().trim().min(2).max(160)).min(1).max(8),
  discountAmount: z.number().int().min(0).max(50_000_000),
});

export async function PUT(request: Request) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: 'Format data tidak valid.' }, { status: 400 });
  }

  const parsed = updatePackageSchema.safeParse(json);
  if (!parsed.success) {
    const first = parsed.error.issues[0]?.message ?? 'Data paket tidak valid.';
    return NextResponse.json({ ok: false, message: first }, { status: 422 });
  }

  const data = parsed.data;
  const db = await getDb();

  if (data.featured) {
    await db.update(packages).set({ featured: 0 }).run();
  }

  await db
    .update(packages)
    .set({
      name: data.name,
      tagline: data.tagline,
      price: data.price,
      priceNote: data.priceNote,
      featured: data.featured ? 1 : 0,
      highlightsJson: JSON.stringify(data.highlights),
      discountAmount: data.discountAmount,
      updatedAt: Date.now(),
    })
    .where(eq(packages.id, data.id))
    .run();

  revalidateTag(SITE_CONTENT_TAG, { expire: 0 });
  revalidatePath('/');
  revalidatePath('/paket-harga');
  revalidatePath('/pesan');
  logSecurityEvent('admin_mutation', { resource: 'package', action: 'update', id: data.id });

  return NextResponse.json({ ok: true });
}
