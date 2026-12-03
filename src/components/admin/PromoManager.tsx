'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { PricingPackage, PromoSettings } from '@/types';
import { formatDateId, formatRupiah } from '@/lib/format';
import { isClaimActive } from '@/lib/discounts';

export interface ClaimListItem {
  id: string;
  code: string;
  userName: string;
  userEmail: string;
  claimedAt: number;
  expiresAt: number;
}

interface PromoManagerProps {
  initialSettings: PromoSettings;
  initialPackages: PricingPackage[];
  initialClaims: ClaimListItem[];
}

export function PromoManager({
  initialSettings,
  initialPackages,
  initialClaims,
}: PromoManagerProps) {
  const router = useRouter();
  const [enabled, setEnabled] = useState(initialSettings.enabled);
  const [durationDays, setDurationDays] = useState(initialSettings.durationDays);
  const [discounts, setDiscounts] = useState(
    initialPackages.map((p) => ({
      id: p.id,
      name: p.name,
      discountAmount: p.discountAmount ?? 0,
    })),
  );
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/promo', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          enabled,
          durationDays: Number(durationDays),
          packageDiscounts: discounts.map((d) => ({
            id: d.id,
            discountAmount: Number(d.discountAmount),
          })),
        }),
      });
      const result = await res.json();
      if (!res.ok || !result.ok) throw new Error(result.message || 'Gagal menyimpan pengaturan promo.');
      setFeedback('Pengaturan promo diperbarui.');
      router.refresh();
    } catch (err: unknown) {
      setFeedback(err instanceof Error ? err.message : 'Gagal menyimpan pengaturan promo.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handleSave} className="rounded-panel border border-line bg-white p-6 space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-ink">Aturan Promo Klaim Akun</h2>
            <p className="text-sm text-muted">
              Pelanggan dapat mengklaim 1 kali setelah login email.
            </p>
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2.5 rounded-control border border-line px-3.5 py-2 text-sm font-semibold text-ink">
            <input
              type="checkbox"
              checked={enabled}
              onChange={(e) => setEnabled(e.target.checked)}
              className="h-4 w-4 rounded border-muted text-blueprint"
            />
            <span>Promo aktif</span>
          </label>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          <div>
            <label htmlFor="promo-days" className="block text-xs font-semibold text-ink">
              Masa berlaku (hari)
            </label>
            <input
              id="promo-days"
              type="number"
              min={1}
              max={365}
              value={durationDays}
              onChange={(e) => setDurationDays(Number(e.target.value))}
              className="mt-1 min-h-10 w-full rounded-control border border-muted/70 px-3 text-sm tabular-nums text-ink focus:border-blueprint focus:outline-none"
            />
          </div>

          {discounts.map((item) => (
            <div key={item.id}>
              <label htmlFor={`promo-pkg-${item.id}`} className="block text-xs font-semibold text-ink">
                Potongan {item.name} (Rp)
              </label>
              <input
                id={`promo-pkg-${item.id}`}
                type="number"
                min={0}
                step={1000}
                value={item.discountAmount}
                onChange={(e) =>
                  setDiscounts((prev) =>
                    prev.map((d) =>
                      d.id === item.id ? { ...d, discountAmount: Number(e.target.value) } : d,
                    ),
                  )
                }
                className="mt-1 min-h-10 w-full rounded-control border border-muted/70 px-3 text-sm tabular-nums text-ink focus:border-blueprint focus:outline-none"
              />
              <span className="mt-0.5 block text-[11px] text-muted">
                {formatRupiah(item.discountAmount)}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            {feedback && (
              <p role="status" aria-live="polite" className="text-sm font-medium text-ink">
                {feedback}
              </p>
            )}
          </div>
          <button
            type="submit"
            disabled={saving}
            className="min-h-10 rounded-control bg-signal px-5 text-sm font-semibold text-ink hover:bg-signal-soft disabled:opacity-60"
          >
            {saving ? 'Menyimpan…' : 'Simpan pengaturan promo'}
          </button>
        </div>
      </form>

      <div className="rounded-panel border border-line bg-white p-6">
        <h2 className="font-display text-lg font-bold text-ink">
          Voucher Diklaim Pelanggan ({initialClaims.length})
        </h2>

        {initialClaims.length === 0 ? (
          <p className="mt-4 text-sm text-muted">Belum ada pelanggan yang mengklaim voucher.</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs font-medium text-muted">
                  <th className="py-3 pr-3">Kode</th>
                  <th className="py-3 pr-3">Pelanggan</th>
                  <th className="py-3 pr-3">Diklaim</th>
                  <th className="py-3 pr-3">Kedaluwarsa</th>
                  <th className="py-3 pl-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {initialClaims.map((c) => {
                  const active = isClaimActive(c);
                  return (
                    <tr key={c.id}>
                      <td className="py-3 pr-3 font-mono text-xs font-bold text-ink">{c.code}</td>
                      <td className="py-3 pr-3">
                        <p className="font-medium text-ink">{c.userName}</p>
                        <p className="text-xs text-muted">{c.userEmail}</p>
                      </td>
                      <td className="py-3 pr-3 text-muted">{formatDateId(c.claimedAt)}</td>
                      <td className="py-3 pr-3 text-muted">{formatDateId(c.expiresAt)}</td>
                      <td className="py-3 pl-3">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            active
                              ? 'bg-green-50 text-success'
                              : 'bg-mist text-muted'
                          }`}
                        >
                          {active ? 'Aktif' : 'Kedaluwarsa'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
