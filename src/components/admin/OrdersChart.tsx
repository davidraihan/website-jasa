import { formatRupiah } from '@/lib/format';

export interface MonthlyMetricPoint {
  label: string;
  orders: number;
  revenue: number;
}

export function OrdersChart({ data }: { data: MonthlyMetricPoint[] }) {
  const maxOrders = Math.max(1, ...data.map((d) => d.orders));

  return (
    <div className="rounded-panel border border-line bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-lg font-semibold text-ink">
          Tren pesanan 6 bulan terakhir
        </h2>
        <span className="text-xs font-medium text-muted">Jumlah order per bulan</span>
      </div>

      <div className="mt-6 grid grid-cols-6 items-end gap-3 h-44 border-b border-line pb-2">
        {data.map((point) => {
          const pct = Math.max(8, Math.round((point.orders / maxOrders) * 100));
          return (
            <div key={point.label} className="flex h-full flex-col items-center justify-end gap-2">
              <span className="text-xs font-semibold tabular-nums text-ink">
                {point.orders}
              </span>
              <div
                title={`${point.label}: ${point.orders} pesanan (${formatRupiah(point.revenue)})`}
                style={{ height: `${point.orders === 0 ? 6 : pct}%` }}
                className="w-full max-w-10 rounded-t-md bg-blueprint transition-all duration-200 hover:bg-ink"
              />
            </div>
          );
        })}
      </div>

      <div className="mt-2 grid grid-cols-6 gap-3 text-center">
        {data.map((point) => (
          <span key={point.label} className="text-xs font-medium text-muted">
            {point.label}
          </span>
        ))}
      </div>
    </div>
  );
}
