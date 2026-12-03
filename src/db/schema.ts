import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt: integer('created_at').notNull(),
});

export const sessions = sqliteTable('sessions', {
  tokenHash: text('token_hash').primaryKey(),
  userId: text('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  expiresAt: integer('expires_at').notNull(),
});

export const discountClaims = sqliteTable('discount_claims', {
  id: text('id').primaryKey(),
  userId: text('user_id')
    .notNull()
    .unique()
    .references(() => users.id, { onDelete: 'cascade' }),
  code: text('code').notNull().unique(),
  claimedAt: integer('claimed_at').notNull(),
  expiresAt: integer('expires_at').notNull(),
});

export const packages = sqliteTable('packages', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  tagline: text('tagline').notNull(),
  price: integer('price').notNull(),
  priceNote: text('price_note').notNull(),
  featured: integer('featured').notNull().default(0),
  highlightsJson: text('highlights_json').notNull(),
  discountAmount: integer('discount_amount').notNull().default(0),
  sortOrder: integer('sort_order').notNull().default(0),
  updatedAt: integer('updated_at').notNull(),
});

export const addons = sqliteTable('addons', {
  id: text('id').primaryKey(),
  label: text('label').notNull(),
  price: text('price').notNull(),
  note: text('note').notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
});

export const promoSettings = sqliteTable('promo_settings', {
  id: text('id').primaryKey(),
  enabled: integer('enabled').notNull().default(1),
  durationDays: integer('duration_days').notNull().default(7),
  updatedAt: integer('updated_at').notNull(),
});

export const orders = sqliteTable('orders', {
  id: text('id').primaryKey(),
  orderCode: text('order_code').notNull().unique(),
  userId: text('user_id').references(() => users.id, { onDelete: 'set null' }),
  customerName: text('customer_name').notNull(),
  customerEmail: text('customer_email').notNull(),
  customerPhone: text('customer_phone').notNull(),
  packageId: text('package_id').notNull(),
  packageName: text('package_name').notNull(),
  basePrice: integer('base_price').notNull(),
  discountAmount: integer('discount_amount').notNull().default(0),
  finalPrice: integer('final_price').notNull(),
  voucherCode: text('voucher_code'),
  addonsJson: text('addons_json').notNull().default('[]'),
  notes: text('notes').notNull(),
  status: text('status').notNull().default('pending'),
  adminNote: text('admin_note').notNull().default(''),
  createdAt: integer('created_at').notNull(),
  updatedAt: integer('updated_at').notNull(),
});

export const consultations = sqliteTable('consultations', {
  id: text('id').primaryKey(),
  nama: text('nama').notNull(),
  email: text('email').notNull(),
  phone: text('phone').notNull(),
  jenisKebutuhan: text('jenis_kebutuhan').notNull(),
  paket: text('paket').notNull(),
  kesiapanMateri: text('kesiapan_materi').notNull(),
  pesan: text('pesan').notNull(),
  voucherCode: text('voucher_code'),
  status: text('status').notNull().default('new'),
  createdAt: integer('created_at').notNull(),
});

export const services = sqliteTable('services', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  summary: text('summary').notNull(),
  idealFor: text('ideal_for').notNull(),
  deliverablesJson: text('deliverables_json').notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
});

export const portfolioItems = sqliteTable('portfolio_items', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  category: text('category').notNull(),
  summary: text('summary').notNull(),
  tagsJson: text('tags_json').notNull(),
  layout: text('layout').notNull().default('hero'),
  isSample: integer('is_sample').notNull().default(1),
  sortOrder: integer('sort_order').notNull().default(0),
});

export const faqs = sqliteTable('faqs', {
  id: text('id').primaryKey(),
  question: text('question').notNull(),
  answer: text('answer').notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
});
