import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import { desc, eq, or } from 'drizzle-orm';
import { createPageMetadata } from '@/lib/seo';
import { getDb } from '@/db';
import { orders } from '@/db/schema';
import { getCurrentAuth } from '@/lib/auth';
import { formatDateId, formatRupiah } from '@/lib/format';
import type { OrderStatus } from '@/types';
import { PageHeader } from '@/components/ui/PageHeader';
import { Container } from '@/components/ui/Container';

export const metadata: Metadata = createPageMetadata({
  title: 'Pesanan Saya',
  description: 'Pantau status dan riwayat pemesanan website Anda.',
  path: '/pesanan-saya',
});

const statusLabel: Record<OrderStatus, { text: string; className: string }> = {
  pending: { text: 'Menunggu', className: 'bg-amber-50 text-amber-700 border-amber-200' },
  processing: { text: 'Diproses', className: 'bg-blueprint-50 text-blueprint border-blueprint/30' },
  completed: { text: 'Selesai', className: 'bg-green-50 text-success border-green-200' },
  cancelled: { text: 'Dibatalkan', className: 'bg-red-50 text-danger border-red-200' },
};

async function OrdersListGate() {
  await connection();
  const auth = await getCurrentAuth();
  if (!auth) {
    redirect('/masuk?next=/pesanan-saya');
  }

  const db = await getDb();
  const rows = await db
    .select()
    .from(orders)
    .where(or(eq(orders.userId, auth.user.id), eq(orders.customerEmail, auth.user.email)))
    .orderBy(desc(orders.createdAt))
    .all();

  if (rows.length === 0) {
    return (
      <div className="rounded-panel border border-line bg-white p-8">
        <p className="text-base text-muted">Belum ada pesanan pada akun {auth.user.email}.</p>
        <Link
          href="/pesan"
          className="mt-4 inline-flex min-h-11 items-center justify-center rounded-control bg-signal px-5 text-sm font-semibold text-ink transition-colors hover:bg-signal-soft"
        >
          Buat pesanan pertama
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {rows.map((order) => {
        const badge = statusLabel[(order.status as OrderStatus) ?? 'pending'] ?? statusLabel.pending;
        const addons = JSON.parse(order.addonsJson || '[]') as string[];

        return (
          <article
            key={order.id}
            className="rounded-panel border border-line bg-white p-6 space-y-4"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-bold text-ink">{order.orderCode}</span>
                  <span
                    className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badge.className}`}
                  >
                    {badge.text}
                  </span>
                </div>
                <h2 className="mt-1 font-display text-xl font-bold text-ink">
                  Paket {order.packageName}
                </h2>
                <p className="text-xs text-muted">Dibuat pada {formatDateId(order.createdAt)}</p>
              </div>

              <div className="text-left sm:text-right">
                <p className="font-display text-2xl font-bold tabular-nums text-ink">
                  {formatRupiah(order.finalPrice)}
                </p>
                {order.discountAmount > 0 && (
                  <p className="text-xs font-medium text-success">
                    Hemat {formatRupiah(order.discountAmount)} ({order.voucherCode})
                  </p>
                )}
              </div>
            </div>

            {addons.length > 0 && (
              <p className="text-sm text-muted">
                Add-on: <span className="text-ink">{addons.join(', ')}</span>
              </p>
            )}

            <p className="text-sm text-muted">
              Brief: <span className="text-ink">{order.notes}</span>
            </p>

            {order.adminNote && (
              <div className="rounded-control border border-blueprint/30 bg-blueprint-50/70 p-3.5 text-sm">
                <p className="font-semibold text-ink">Catatan tim:</p>
                <p className="mt-0.5 text-muted">{order.adminNote}</p>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

export default function PesananSayaPage() {
  return (
    <>
      <PageHeader
        title="Pesanan Saya"
        description="Daftar pesanan website Anda beserta pembaruan status dari tim."
      />

      <section className="py-12 sm:py-20">
        <Container>
          <Suspense fallback={<p className="text-sm text-muted">Memuat riwayat pesanan…</p>}>
            <OrdersListGate />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
