import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import * as schema from './schema';
import { addOns as defaultAddOns, pricingPackages as defaultPackages } from '@/content/packages';
import { services as defaultServices } from '@/content/services';
import { portfolioItems as defaultPortfolio } from '@/content/portfolio';
import { faqs as defaultFaqs } from '@/content/faqs';
import { DEFAULT_PACKAGE_DISCOUNTS } from '@/lib/discounts';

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

function seedInitialContent(db: ReturnType<typeof drizzle<typeof schema>>) {
  const now = Date.now();

  if (db.select().from(schema.packages).all().length === 0) {
    defaultPackages.forEach((pkg, index) => {
      db.insert(schema.packages)
        .values({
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
        })
        .run();
    });
  }

  if (db.select().from(schema.addons).all().length === 0) {
    defaultAddOns.forEach((item, index) => {
      db.insert(schema.addons)
        .values({
          id: `addon-${index + 1}`,
          label: item.label,
          price: item.price,
          note: item.note,
          sortOrder: index,
        })
        .run();
    });
  }

  if (db.select().from(schema.promoSettings).all().length === 0) {
    db.insert(schema.promoSettings)
      .values({
        id: 'default',
        enabled: 1,
        durationDays: 7,
        updatedAt: now,
      })
      .run();
  }

  if (db.select().from(schema.services).all().length === 0) {
    defaultServices.forEach((svc, index) => {
      db.insert(schema.services)
        .values({
          id: svc.id,
          title: svc.title,
          summary: svc.summary,
          idealFor: svc.idealFor,
          deliverablesJson: JSON.stringify(svc.deliverables),
          sortOrder: index,
        })
        .run();
    });
  }

  if (db.select().from(schema.portfolioItems).all().length === 0) {
    defaultPortfolio.forEach((item, index) => {
      db.insert(schema.portfolioItems)
        .values({
          id: item.id,
          title: item.title,
          category: item.category,
          summary: item.summary,
          tagsJson: JSON.stringify(item.tags),
          layout: item.layout,
          isSample: item.isSample ? 1 : 0,
          sortOrder: index,
        })
        .run();
    });
  }

  if (db.select().from(schema.faqs).all().length === 0) {
    defaultFaqs.forEach((faq, index) => {
      db.insert(schema.faqs)
        .values({
          id: faq.id,
          question: faq.question,
          answer: faq.answer,
          sortOrder: index,
        })
        .run();
    });
  }
}

export function createDatabase(filePath: string) {
  if (filePath !== ':memory:') {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
  }
  const sqlite = new Database(filePath);
  if (filePath !== ':memory:') {
    sqlite.pragma('journal_mode = WAL');
  }
  sqlite.pragma('busy_timeout = 5000');
  sqlite.exec(SCHEMA_SQL);
  const db = drizzle(sqlite, { schema });
  seedInitialContent(db);
  return db;
}

export type AppDatabase = ReturnType<typeof createDatabase>;

const globalForDb = globalThis as unknown as { __appDbV2?: AppDatabase };

export function getDb(): AppDatabase {
  if (!globalForDb.__appDbV2) {
    const dbPath = path.join(process.cwd(), 'data', 'app.db');
    globalForDb.__appDbV2 = createDatabase(dbPath);
  }
  return globalForDb.__appDbV2;
}
