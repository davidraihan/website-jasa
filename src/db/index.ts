import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import * as schema from './schema.ts';
import { addOns as defaultAddOns, pricingPackages as defaultPackages } from '../content/packages.ts';
import { services as defaultServices } from '../content/services.ts';
import { portfolioItems as defaultPortfolio } from '../content/portfolio.ts';
import { faqs as defaultFaqs } from '../content/faqs.ts';
import { DEFAULT_PACKAGE_DISCOUNTS } from '../lib/discounts.ts';

const SCHEMA_SQL = `
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS discount_claims (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    code TEXT NOT NULL UNIQUE,
    claimed_at INTEGER NOT NULL,
    expires_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS packages (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    tagline TEXT NOT NULL,
    price INTEGER NOT NULL,
    price_note TEXT NOT NULL,
    featured INTEGER NOT NULL DEFAULT 0,
    highlights_json TEXT NOT NULL,
    discount_amount INTEGER NOT NULL DEFAULT 0,
    sort_order INTEGER NOT NULL DEFAULT 0,
    updated_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS addons (
    id TEXT PRIMARY KEY,
    label TEXT NOT NULL,
    price TEXT NOT NULL,
    note TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS promo_settings (
    id TEXT PRIMARY KEY,
    enabled INTEGER NOT NULL DEFAULT 1,
    duration_days INTEGER NOT NULL DEFAULT 7,
    updated_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    order_code TEXT NOT NULL UNIQUE,
    user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    package_id TEXT NOT NULL,
    package_name TEXT NOT NULL,
    base_price INTEGER NOT NULL,
    discount_amount INTEGER NOT NULL DEFAULT 0,
    final_price INTEGER NOT NULL,
    voucher_code TEXT,
    addons_json TEXT NOT NULL DEFAULT '[]',
    notes TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    admin_note TEXT NOT NULL DEFAULT '',
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS consultations (
    id TEXT PRIMARY KEY,
    nama TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    jenis_kebutuhan TEXT NOT NULL,
    paket TEXT NOT NULL,
    kesiapan_materi TEXT NOT NULL,
    pesan TEXT NOT NULL,
    voucher_code TEXT,
    status TEXT NOT NULL DEFAULT 'new',
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS services (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    summary TEXT NOT NULL,
    ideal_for TEXT NOT NULL,
    deliverables_json TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS portfolio_items (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    summary TEXT NOT NULL,
    tags_json TEXT NOT NULL,
    layout TEXT NOT NULL DEFAULT 'hero',
    is_sample INTEGER NOT NULL DEFAULT 1,
    sort_order INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS faqs (
    id TEXT PRIMARY KEY,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
  );
`;

async function seedInitialContent(db: ReturnType<typeof drizzle<typeof schema>>) {
  const now = Date.now();
  const [pkgRow, addonRow, promoRow, svcRow, portRow, faqRow] = await Promise.all([
    db.select({ id: schema.packages.id }).from(schema.packages).limit(1).get(),
    db.select({ id: schema.addons.id }).from(schema.addons).limit(1).get(),
    db.select({ id: schema.promoSettings.id }).from(schema.promoSettings).limit(1).get(),
    db.select({ id: schema.services.id }).from(schema.services).limit(1).get(),
    db.select({ id: schema.portfolioItems.id }).from(schema.portfolioItems).limit(1).get(),
    db.select({ id: schema.faqs.id }).from(schema.faqs).limit(1).get(),
  ]);

  const tasks: Promise<unknown>[] = [];

  if (!pkgRow) {
    tasks.push(
      db
        .insert(schema.packages)
        .values(
          defaultPackages.map((pkg, index) => ({
            id: pkg.id,
            name: pkg.name,
            tagline: pkg.tagline,
            price: pkg.price,
            priceNote: pkg.priceNote,
            featured: pkg.featured ? 1 : 0,
            highlightsJson: JSON.stringify(pkg.highlights),
            discountAmount: DEFAULT_PACKAGE_DISCOUNTS[pkg.id],
            sortOrder: index,
            updatedAt: now,
          })),
        )
        .onConflictDoNothing()
        .run(),
    );
  }

  if (!addonRow) {
    tasks.push(
      db
        .insert(schema.addons)
        .values(
          defaultAddOns.map((item, index) => ({
            id: `addon-${index + 1}`,
            label: item.label,
            price: item.price,
            note: item.note,
            sortOrder: index,
          })),
        )
        .onConflictDoNothing()
        .run(),
    );
  }

  if (!promoRow) {
    tasks.push(
      db
        .insert(schema.promoSettings)
        .values({
          id: 'default',
          enabled: 1,
          durationDays: 7,
          updatedAt: now,
        })
        .onConflictDoNothing()
        .run(),
    );
  }

  if (!svcRow) {
    tasks.push(
      db
        .insert(schema.services)
        .values(
          defaultServices.map((svc, index) => ({
            id: svc.id,
            title: svc.title,
            summary: svc.summary,
            idealFor: svc.idealFor,
            deliverablesJson: JSON.stringify(svc.deliverables),
            sortOrder: index,
          })),
        )
        .onConflictDoNothing()
        .run(),
    );
  }

  if (!portRow) {
    tasks.push(
      db
        .insert(schema.portfolioItems)
        .values(
          defaultPortfolio.map((item, index) => ({
            id: item.id,
            title: item.title,
            category: item.category,
            summary: item.summary,
            tagsJson: JSON.stringify(item.tags),
            layout: item.layout,
            isSample: item.isSample ? 1 : 0,
            sortOrder: index,
          })),
        )
        .onConflictDoNothing()
        .run(),
    );
  }

  if (!faqRow) {
    tasks.push(
      db
        .insert(schema.faqs)
        .values(
          defaultFaqs.map((faq, index) => ({
            id: faq.id,
            question: faq.question,
            answer: faq.answer,
            sortOrder: index,
          })),
        )
        .onConflictDoNothing()
        .run(),
    );
  }

  if (tasks.length > 0) {
    await Promise.all(tasks);
  }
}

function resolveDatabaseTarget(explicitUrl?: string, explicitAuthToken?: string) {
  if (explicitUrl) {
    return { url: explicitUrl, authToken: explicitAuthToken };
  }

  const tursoUrl = process.env.TURSO_DATABASE_URL?.trim();
  const tursoAuthToken = process.env.TURSO_AUTH_TOKEN?.trim();
  if (tursoUrl) {
    return { url: tursoUrl, authToken: tursoAuthToken };
  }

  if (process.env.VERCEL) {
    throw new Error('TURSO_DATABASE_URL wajib dikonfigurasi untuk deployment Vercel.');
  }

  const dbPath = path.join(process.cwd(), 'data', 'app.db');
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  return { url: `file:${dbPath}`, authToken: undefined };
}

export async function createDatabase(explicitUrl?: string, explicitAuthToken?: string) {
  const { url, authToken } = resolveDatabaseTarget(explicitUrl, explicitAuthToken);
  const client = createClient({
    url,
    ...(authToken ? { authToken } : {}),
    timeout: 5000,
  });

  if (url.startsWith('file:')) {
    await client.execute('PRAGMA journal_mode = WAL');
  }
  await client.executeMultiple(SCHEMA_SQL);

  const db = drizzle(client, { schema });
  await seedInitialContent(db);
  return db;
}

export type AppDatabase = Awaited<ReturnType<typeof createDatabase>>;

const globalForDb = globalThis as unknown as {
  __appDbV3?: AppDatabase;
  __appDbV3Promise?: Promise<AppDatabase>;
};

export async function getDb(): Promise<AppDatabase> {
  if (globalForDb.__appDbV3) {
    return globalForDb.__appDbV3;
  }
  if (!globalForDb.__appDbV3Promise) {
    globalForDb.__appDbV3Promise = createDatabase()
      .then((db) => {
        globalForDb.__appDbV3 = db;
        return db;
      })
      .catch((err) => {
        globalForDb.__appDbV3Promise = undefined;
        throw err;
      });
  }
  return globalForDb.__appDbV3Promise;
}
