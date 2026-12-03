import { Suspense } from 'react';
import Link from 'next/link';
import { desc } from 'drizzle-orm';
import { Clock, MessageSquare, ShoppingBag, Tag, Wallet } from 'lucide-react';
import { getDb } from '@/db';
import { consultations, discountClaims, orders } from '@/db/schema';
import { requireAdmin } from '@/lib/admin-auth';
import { formatDateId, formatRupiah } from '@/lib/format';
import { isClaimActive } from '@/lib/discounts';
import { MetricCard } from '@/components/admin/MetricCard';
import { OrdersChart, type MonthlyMetricPoint } from '@/components/admin/OrdersChart';
import { OrderStatusBadge } from '@/components/admin/StatusBadge';

function buildMonthlySeries(
  allOrders: { createdAt: number; finalPrice: number; status: string }[],
  now = Date.now(),
): MonthlyMetricPoint[] {
  const formatter = new Intl.DateTimeFormat('id-ID', { month: 'short' });
  const base = new Date(now);
  const buckets: MonthlyMetricPoint[] = [];

  for (let i = 5; i >= 0; i--) {
    const d = new Date(base.getFullYear(), base.getMonth() - i, 1);
    const start = d.getTime();
    const end = new Date(d.getFullYear(), d.getMonth() + 1, 1).getTime();
    const monthOrders = allOrders.filter((o) => o.createdAt >= start && o.createdAt < end);
    const revenue = monthOrders
      .filter((o) => o.status !== 'cancelled')
      .reduce((sum, o) => sum + o.finalPrice, 0);

    buckets.push({
      label: formatter.format(d),
      orders: monthOrders.length,
      revenue,
    });
  }

  return buckets;
}

async function loadOverviewMetrics() {
  const db = await getDb();
  const now = Date.now();

  const [allOrders, allConsults, allClaims] = await Promise.all([
    db.select().from(orders).orderBy(desc(orders.createdAt)).all(),
    db.select().from(consultations).all(),
    db.select().from(discountClaims).all(),
  ]);

  const activeOrders = allOrders.filter((o) => o.status === 'pending' || o.status === 'processing').length;
  const totalRevenue = allOrders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.finalPrice, 0);
  const activeVouchers = allClaims.filter((c) => isClaimActive(c, now)).length;
  const newConsults = allConsults.filter((c) => c.status === 'new').length;

  return {
    totalOrders: allOrders.length,
    activeOrders,
    totalRevenue,
    totalConsults: allConsults.length,
    newConsults,
    activeVouchers,
    totalClaims: allClaims.length,
    monthlySeries: buildMonthlySeries(allOrders, now),
    recentOrders: allOrders.slice(0, 6),
  };
}

async function OverviewContent() {
  await requireAdmin();
  const {
    totalOrders,
    activeOrders,
    totalRevenue,
    totalConsults,
    newConsults,
    activeVouchers,
    totalClaims,
    monthlySeries,
    recentOrders,
  } = await loadOverviewMetrics();

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          icon={<ShoppingBag />}
          label="Total pesanan"
          value={totalOrders}
          note={`${activeOrders} menunggu atau diproses`}
        />
        <MetricCard
          icon={<Wallet />}
          label="Nilai order aktif"
          value={formatRupiah(totalRevenue)}
          note="Akumulasi pesanan non-batal"
        />
        <MetricCard
          icon={<MessageSquare />}
          label="Konsultasi masuk"
          value={totalConsults}
          note={`${newConsults} belum ditinjau`}
        />
        <MetricCard
          icon={<Tag />}
          label="Voucher aktif"
          value={activeVouchers}
          note={`Dari ${totalClaims} total klaim`}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-5">
          <OrdersChart data={monthlySeries} />
        </div>

        <div className="xl:col-span-7 rounded-panel border border-line bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-lg font-semibold text-ink">Pesanan terbaru</h2>
            <Link href="/admin/pesanan" className="text-sm font-semibold text-blueprint hover:text-ink">
              Lihat semua
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <div className="mt-6 flex items-center gap-2 text-sm text-muted">
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span>Belum ada pesanan masuk.</span>
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-y border-line text-xs font-medium text-muted">
                    <th className="py-3 pr-3">Kode</th>
                    <th className="py-3 pr-3">Pelanggan</th>
                    <th className="py-3 pr-3">Paket</th>
                    <th className="py-3 pr-3 text-right">Total</th>
                    <th className="py-3 pl-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-mist/30">
                      <td className="py-3 pr-3 font-mono text-xs font-bold text-ink">
                        {order.orderCode}
                      </td>
                      <td className="py-3 pr-3">
                        <p className="font-medium text-ink">{order.customerName}</p>
                        <p className="text-xs text-muted">{formatDateId(order.createdAt)}</p>
                      </td>
                      <td className="py-3 pr-3 text-ink">{order.packageName}</td>
                      <td className="py-3 pr-3 text-right font-semibold tabular-nums text-ink">
                        {formatRupiah(order.finalPrice)}
                      </td>
                      <td className="py-3 pl-3">
                        <OrderStatusBadge status={order.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default function AdminOverviewPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-display text-2xl font-bold text-ink">Ringkasan Dashboard</h1>
        <Link
          href="/admin/pesanan"
          className="inline-flex min-h-10 items-center justify-center rounded-control border border-line bg-white px-4 text-sm font-semibold text-ink transition-colors hover:bg-mist"
        >
          Kelola semua pesanan
        </Link>
      </div>

      <Suspense fallback={<p className="text-sm text-muted">Memuat ringkasan…</p>}>
        <OverviewContent />
      </Suspense>
    </div>
  );
}
