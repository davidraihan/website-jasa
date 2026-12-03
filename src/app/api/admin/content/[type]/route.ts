import { randomUUID } from 'node:crypto';
import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { getDb } from '@/db';
import { faqs, portfolioItems, services } from '@/db/schema';
import { requireAdminApi } from '@/lib/admin-auth';
import { logSecurityEvent } from '@/lib/security';
import { SITE_CONTENT_TAG } from '@/lib/store-data';

const serviceSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(2).max(100),
  summary: z.string().trim().min(4).max(300),
  idealFor: z.string().trim().min(2).max(200),
  deliverables: z.array(z.string().trim().min(1).max(160)).min(1).max(8),
});

const portfolioSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(2).max(100),
  category: z.string().trim().min(2).max(60),
  summary: z.string().trim().min(4).max(300),
  tags: z.array(z.string().trim().min(1).max(40)).min(1).max(6),
  layout: z.enum(['hero', 'catalog', 'article']),
});

const faqSchema = z.object({
  id: z.string().optional(),
  question: z.string().trim().min(4).max(200),
  answer: z.string().trim().min(4).max(600),
});

const contentDeleteSchema = z.object({
  id: z.string().trim().min(1).max(100),
});

function invalidateAll() {
  revalidateTag(SITE_CONTENT_TAG, { expire: 0 });
  revalidatePath('/');
  revalidatePath('/layanan');
  revalidatePath('/portofolio');
  revalidatePath('/paket-harga');
}

export async function POST(
  request: Request,
  context: { params: Promise<{ type: string }> },
) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  const { type } = await context.params;
  const body = await request.json().catch(() => null);
  const db = await getDb();

  if (type === 'services') {
    const parsed = serviceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, message: 'Data layanan tidak valid.' }, { status: 422 });
    }
    const id = randomUUID();
    const count = (await db.select({ id: services.id }).from(services).all()).length;
    await db
      .insert(services)
      .values({
        id,
        title: parsed.data.title,
        summary: parsed.data.summary,
        idealFor: parsed.data.idealFor,
        deliverablesJson: JSON.stringify(parsed.data.deliverables),
        sortOrder: count,
      })
      .run();
    invalidateAll();
    logSecurityEvent('admin_mutation', { resource: 'services', action: 'create' });
    return NextResponse.json({ ok: true, id }, { status: 201 });
  }

  if (type === 'portfolio') {
    const parsed = portfolioSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, message: 'Data portofolio tidak valid.' }, { status: 422 });
    }
    const id = randomUUID();
    const count = (await db.select({ id: portfolioItems.id }).from(portfolioItems).all()).length;
    await db
      .insert(portfolioItems)
      .values({
        id,
        title: parsed.data.title,
        category: parsed.data.category,
        summary: parsed.data.summary,
        tagsJson: JSON.stringify(parsed.data.tags),
        layout: parsed.data.layout,
        isSample: 0,
        sortOrder: count,
      })
      .run();
    invalidateAll();
    logSecurityEvent('admin_mutation', { resource: 'portfolio', action: 'create' });
    return NextResponse.json({ ok: true, id }, { status: 201 });
  }

  if (type === 'faqs') {
    const parsed = faqSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, message: 'Data FAQ tidak valid.' }, { status: 422 });
    }
    const id = randomUUID();
    const count = (await db.select({ id: faqs.id }).from(faqs).all()).length;
    await db
      .insert(faqs)
      .values({
        id,
        question: parsed.data.question,
        answer: parsed.data.answer,
        sortOrder: count,
      })
      .run();
    invalidateAll();
    logSecurityEvent('admin_mutation', { resource: 'faqs', action: 'create' });
    return NextResponse.json({ ok: true, id }, { status: 201 });
  }

  return NextResponse.json({ ok: false, message: 'Tipe konten tidak dikenal.' }, { status: 404 });
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ type: string }> },
) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  const { type } = await context.params;
  const body = await request.json().catch(() => null);
  const db = await getDb();

  if (type === 'services') {
    const parsed = serviceSchema.extend({ id: z.string().trim().min(1).max(100) }).safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, message: 'Data layanan tidak valid.' }, { status: 422 });
    }
    const res = await db
      .update(services)
      .set({
        title: parsed.data.title,
        summary: parsed.data.summary,
        idealFor: parsed.data.idealFor,
        deliverablesJson: JSON.stringify(parsed.data.deliverables),
      })
      .where(eq(services.id, parsed.data.id))
      .run();
    if (res.rowsAffected === 0) {
      return NextResponse.json({ ok: false, message: 'Layanan tidak ditemukan.' }, { status: 404 });
    }
    invalidateAll();
    logSecurityEvent('admin_mutation', { resource: 'services', action: 'update' });
    return NextResponse.json({ ok: true });
  }

  if (type === 'portfolio') {
    const parsed = portfolioSchema.extend({ id: z.string().trim().min(1).max(100) }).safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, message: 'Data portofolio tidak valid.' }, { status: 422 });
    }
    const res = await db
      .update(portfolioItems)
      .set({
        title: parsed.data.title,
        category: parsed.data.category,
        summary: parsed.data.summary,
        tagsJson: JSON.stringify(parsed.data.tags),
        layout: parsed.data.layout,
      })
      .where(eq(portfolioItems.id, parsed.data.id))
      .run();
    if (res.rowsAffected === 0) {
      return NextResponse.json({ ok: false, message: 'Portofolio tidak ditemukan.' }, { status: 404 });
    }
    invalidateAll();
    logSecurityEvent('admin_mutation', { resource: 'portfolio', action: 'update' });
    return NextResponse.json({ ok: true });
  }

  if (type === 'faqs') {
    const parsed = faqSchema.extend({ id: z.string().trim().min(1).max(100) }).safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, message: 'Data FAQ tidak valid.' }, { status: 422 });
    }
    const res = await db
      .update(faqs)
      .set({ question: parsed.data.question, answer: parsed.data.answer })
      .where(eq(faqs.id, parsed.data.id))
      .run();
    if (res.rowsAffected === 0) {
      return NextResponse.json({ ok: false, message: 'FAQ tidak ditemukan.' }, { status: 404 });
    }
    invalidateAll();
    logSecurityEvent('admin_mutation', { resource: 'faqs', action: 'update' });
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ ok: false, message: 'Tipe konten tidak dikenal.' }, { status: 404 });
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ type: string }> },
) {
  const auth = await requireAdminApi(request);
  if (auth.error) return auth.error;

  const { type } = await context.params;
  const parsed = contentDeleteSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: 'ID wajib diisi.' }, { status: 422 });
  }

  const db = await getDb();
  let rowsAffected = 0;
  if (type === 'services') rowsAffected = (await db.delete(services).where(eq(services.id, parsed.data.id)).run()).rowsAffected;
  else if (type === 'portfolio') rowsAffected = (await db.delete(portfolioItems).where(eq(portfolioItems.id, parsed.data.id)).run()).rowsAffected;
  else if (type === 'faqs') rowsAffected = (await db.delete(faqs).where(eq(faqs.id, parsed.data.id)).run()).rowsAffected;
  else return NextResponse.json({ ok: false, message: 'Tipe konten tidak dikenal.' }, { status: 404 });

  if (rowsAffected === 0) {
    return NextResponse.json({ ok: false, message: 'Konten tidak ditemukan.' }, { status: 404 });
  }

  invalidateAll();
  logSecurityEvent('admin_mutation', { resource: type, action: 'delete' });
  return NextResponse.json({ ok: true });
}
