import { Suspense } from 'react';
import { desc, eq } from 'drizzle-orm';
import { getDb } from '@/db';
import { discountClaims, users } from '@/db/schema';
import { requireAdmin } from '@/lib/admin-auth';
import { getPackages, getPromoSettings } from '@/lib/store-data';
import { PromoManager } from '@/components/admin/PromoManager';

async function PromoContent() {
  await requireAdmin();
  const db = await getDb();
  const [settings, packages, claims] = await Promise.all([
    getPromoSettings(),
    getPackages(),
    db
      .select({
        id: discountClaims.id,
        code: discountClaims.code,
        claimedAt: discountClaims.claimedAt,
        expiresAt: discountClaims.expiresAt,
        userName: users.name,
        userEmail: users.email,
      })
      .from(discountClaims)
      .innerJoin(users, eq(discountClaims.userId, users.id))
      .orderBy(desc(discountClaims.claimedAt))
      .all(),
  ]);

  return (
    <PromoManager
      initialSettings={settings}
      initialPackages={packages}
      initialClaims={claims}
    />
  );
}

export default function AdminPromoPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold text-ink">Promo &amp; Voucher</h1>
      <Suspense fallback={<p className="text-sm text-muted">Memuat data promo…</p>}>
        <PromoContent />
      </Suspense>
    </div>
  );
}
