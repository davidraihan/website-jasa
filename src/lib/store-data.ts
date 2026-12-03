import { cacheTag } from 'next/cache';
import { asc } from 'drizzle-orm';
import { getDb } from '@/db';
import {
  addons,
  faqs,
  packages,
  portfolioItems,
  promoSettings,
  services,
} from '@/db/schema';
import type {
  AddOn,
  FaqItem,
  PackageId,
  PortfolioItem,
  PricingPackage,
  PromoSettings,
  Service,
} from '@/types';

export const SITE_CONTENT_TAG = 'site-content';

export async function getPackages(): Promise<PricingPackage[]> {
  'use cache';
  cacheTag(SITE_CONTENT_TAG);

  const db = await getDb();
  const rows = await db.select().from(packages).orderBy(asc(packages.sortOrder)).all();
  return rows.map((row) => ({
    id: row.id as PackageId,
    name: row.name,
    tagline: row.tagline,
    price: row.price,
    priceNote: row.priceNote,
    featured: row.featured === 1,
    highlights: JSON.parse(row.highlightsJson) as string[],
    discountAmount: row.discountAmount,
  }));
}

export async function getAddOns(): Promise<AddOn[]> {
  'use cache';
  cacheTag(SITE_CONTENT_TAG);

  const db = await getDb();
  const rows = await db.select().from(addons).orderBy(asc(addons.sortOrder)).all();
  return rows.map((row) => ({
    id: row.id,
    label: row.label,
    price: row.price,
    note: row.note,
  }));
}

export async function getPromoSettings(): Promise<PromoSettings> {
  'use cache';
  cacheTag(SITE_CONTENT_TAG);

  const db = await getDb();
  const row = await db.select().from(promoSettings).get();
  if (!row) {
    return { enabled: true, durationDays: 7, updatedAt: Date.now() };
  }
  return {
    enabled: row.enabled === 1,
    durationDays: row.durationDays,
    updatedAt: row.updatedAt,
  };
}

export async function getServices(): Promise<Service[]> {
  'use cache';
  cacheTag(SITE_CONTENT_TAG);

  const db = await getDb();
  const rows = await db.select().from(services).orderBy(asc(services.sortOrder)).all();
  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    summary: row.summary,
    idealFor: row.idealFor,
    deliverables: JSON.parse(row.deliverablesJson) as string[],
  }));
}

export async function getPortfolioItems(): Promise<PortfolioItem[]> {
  'use cache';
  cacheTag(SITE_CONTENT_TAG);

  const db = await getDb();
  const rows = await db.select().from(portfolioItems).orderBy(asc(portfolioItems.sortOrder)).all();
  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    category: row.category,
    summary: row.summary,
    tags: JSON.parse(row.tagsJson) as string[],
    layout: row.layout as PortfolioItem['layout'],
    isSample: row.isSample === 1,
  }));
}

export async function getFaqs(): Promise<FaqItem[]> {
  'use cache';
  cacheTag(SITE_CONTENT_TAG);

  const db = await getDb();
  const rows = await db.select().from(faqs).orderBy(asc(faqs.sortOrder)).all();
  return rows.map((row) => ({
    id: row.id,
    question: row.question,
    answer: row.answer,
  }));
}
