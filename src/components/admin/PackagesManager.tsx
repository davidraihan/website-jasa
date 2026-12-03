'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2 } from 'lucide-react';
import type { AddOn, PricingPackage } from '@/types';
import { formatRupiah } from '@/lib/format';

interface PackagesManagerProps {
  initialPackages: PricingPackage[];
  initialAddOns: AddOn[];
}

export function PackagesManager({ initialPackages, initialAddOns }: PackagesManagerProps) {
  const router = useRouter();
  const [packages, setPackages] = useState(initialPackages);
  const [addons, setAddons] = useState(initialAddOns);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [newAddonLabel, setNewAddonLabel] = useState('');
  const [newAddonPrice, setNewAddonPrice] = useState('');
  const [newAddonNote, setNewAddonNote] = useState('');

  const updatePkgField = <K extends keyof PricingPackage>(
    id: string,
    key: K,
    value: PricingPackage[K],
  ) => {
    setPackages((prev) =>
      prev.map((p) => {
        if (key === 'featured' && value === true) {
          return { ...p, featured: p.id === id };
        }
        return p.id === id ? { ...p, [key]: value } : p;
      }),
    );
  };

  const handleSavePackage = async (pkg: PricingPackage) => {
    setSavingId(pkg.id);
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/packages', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: pkg.id,
          name: pkg.name,
          tagline: pkg.tagline,
          price: Number(pkg.price),
          priceNote: pkg.priceNote,
          featured: pkg.featured,
          highlights: pkg.highlights.map((h) => h.trim()).filter(Boolean),
          discountAmount: Number(pkg.discountAmount ?? 0),
        }),
      });
      const result = await res.json();
      if (!res.ok || !result.ok) {
        throw new Error(result.message || 'Gagal menyimpan paket.');
      }
      setFeedback(`Paket ${pkg.name} disimpan.`);
      router.refresh();
    } catch (err: unknown) {
      setFeedback(err instanceof Error ? err.message : 'Gagal menyimpan paket.');
    } finally {
      setSavingId(null);
    }
  };

  const handleCreateAddon = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const res = await fetch('/api/admin/addons', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        label: newAddonLabel,
        price: newAddonPrice,
        note: newAddonNote,
      }),
    });
    const result = await res.json();
    if (res.ok && result.ok) {
      setAddons((prev) => [
        ...prev,
        { id: result.id, label: newAddonLabel, price: newAddonPrice, note: newAddonNote },
      ]);
      setNewAddonLabel('');
      setNewAddonPrice('');
      setNewAddonNote('');
      setFeedback('Add-on ditambahkan.');
      router.refresh();
    } else {
      setFeedback(result.message || 'Gagal menambah add-on.');
    }
  };

  const handleDeleteAddon = async (id?: string) => {
    if (!id) return;
    setFeedback(null);
    const res = await fetch('/api/admin/addons', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setAddons((prev) => prev.filter((a) => a.id !== id));
      setFeedback('Add-on dihapus.');
      router.refresh();
    }
  };

  return (
    <div className="space-y-8">
      {feedback && (
        <p role="status" aria-live="polite" className="rounded-control border border-line bg-white px-4 py-2.5 text-sm font-medium text-ink">
          {feedback}
        </p>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {packages.map((pkg) => (
          <div key={pkg.id} className="rounded-panel border border-line bg-white p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold uppercase text-muted">{pkg.id}</span>
              <label className="flex items-center gap-2 text-xs font-semibold text-ink cursor-pointer">
                <input
                  type="checkbox"
                  checked={pkg.featured}
                  onChange={(e) => updatePkgField(pkg.id, 'featured', e.target.checked)}
                  className="h-4 w-4 rounded border-muted text-blueprint"
                />
                <span>Paket unggulan</span>
              </label>
            </div>

            <div>
              <label htmlFor={`pkg-name-${pkg.id}`} className="block text-xs font-semibold text-ink">
                Nama paket
              </label>
              <input
                id={`pkg-name-${pkg.id}`}
                type="text"
                value={pkg.name}
                onChange={(e) => updatePkgField(pkg.id, 'name', e.target.value)}
                className="mt-1 min-h-10 w-full rounded-control border border-muted/70 px-3 text-sm text-ink focus:border-blueprint focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor={`pkg-tagline-${pkg.id}`} className="block text-xs font-semibold text-ink">
                Tagline
              </label>
              <textarea
                id={`pkg-tagline-${pkg.id}`}
                rows={2}
                value={pkg.tagline}
                onChange={(e) => updatePkgField(pkg.id, 'tagline', e.target.value)}
                className="mt-1 w-full rounded-control border border-muted/70 p-2.5 text-sm text-ink focus:border-blueprint focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor={`pkg-price-${pkg.id}`} className="block text-xs font-semibold text-ink">
                  Harga (Rp)
                </label>
                <input
                  id={`pkg-price-${pkg.id}`}
                  type="number"
                  min={0}
                  step={1000}
                  value={pkg.price}
                  onChange={(e) => updatePkgField(pkg.id, 'price', Number(e.target.value))}
                  className="mt-1 min-h-10 w-full rounded-control border border-muted/70 px-3 text-sm tabular-nums text-ink focus:border-blueprint focus:outline-none"
                />
                <span className="mt-0.5 block text-[11px] text-muted">{formatRupiah(pkg.price)}</span>
              </div>

              <div>
                <label htmlFor={`pkg-disc-${pkg.id}`} className="block text-xs font-semibold text-ink">
                  Potongan promo (Rp)
                </label>
                <input
                  id={`pkg-disc-${pkg.id}`}
                  type="number"
                  min={0}
                  step={1000}
                  value={pkg.discountAmount ?? 0}
                  onChange={(e) => updatePkgField(pkg.id, 'discountAmount', Number(e.target.value))}
                  className="mt-1 min-h-10 w-full rounded-control border border-muted/70 px-3 text-sm tabular-nums text-ink focus:border-blueprint focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor={`pkg-note-${pkg.id}`} className="block text-xs font-semibold text-ink">
                Catatan harga / estimasi
              </label>
              <input
                id={`pkg-note-${pkg.id}`}
                type="text"
                value={pkg.priceNote}
                onChange={(e) => updatePkgField(pkg.id, 'priceNote', e.target.value)}
                className="mt-1 min-h-10 w-full rounded-control border border-muted/70 px-3 text-sm text-ink focus:border-blueprint focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor={`pkg-hl-${pkg.id}`} className="block text-xs font-semibold text-ink">
                Fitur utama (1 poin per baris)
              </label>
              <textarea
                id={`pkg-hl-${pkg.id}`}
                rows={4}
                value={pkg.highlights.join('\n')}
                onChange={(e) =>
                  updatePkgField(pkg.id, 'highlights', e.target.value.split('\n'))
                }
                className="mt-1 w-full rounded-control border border-muted/70 p-2.5 text-sm text-ink focus:border-blueprint focus:outline-none"
              />
            </div>

            <button
              type="button"
              disabled={savingId === pkg.id}
              onClick={() => handleSavePackage(pkg)}
              className="flex min-h-10 w-full items-center justify-center rounded-control bg-signal px-4 text-sm font-semibold text-ink hover:bg-signal-soft disabled:opacity-60"
            >
              {savingId === pkg.id ? 'Menyimpan…' : `Simpan paket ${pkg.name}`}
            </button>
          </div>
        ))}
      </div>

      <div className="rounded-panel border border-line bg-white p-6 space-y-6">
        <h2 className="font-display text-lg font-bold text-ink">Layanan Tambahan (Add-on)</h2>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs font-medium text-muted">
                <th className="py-2.5 pr-3">Nama Add-on</th>
                <th className="py-2.5 pr-3">Biaya</th>
                <th className="py-2.5 pr-3">Keterangan</th>
                <th className="py-2.5 pl-3 text-right">Hapus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {addons.map((item) => (
                <tr key={item.id ?? item.label}>
                  <td className="py-3 pr-3 font-medium text-ink">{item.label}</td>
                  <td className="py-3 pr-3 font-medium text-blueprint">{item.price}</td>
                  <td className="py-3 pr-3 text-muted">{item.note}</td>
                  <td className="py-3 pl-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleDeleteAddon(item.id)}
                      aria-label={`Hapus ${item.label}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-control text-muted hover:bg-red-50 hover:text-danger"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form onSubmit={handleCreateAddon} className="grid grid-cols-1 gap-3 border-t border-line pt-5 sm:grid-cols-4 sm:items-end">
          <div>
            <label htmlFor="addon-label" className="block text-xs font-semibold text-ink">
              Nama layanan tambahan
            </label>
            <input
              id="addon-label"
              type="text"
              required
              value={newAddonLabel}
              onChange={(e) => setNewAddonLabel(e.target.value)}
              className="mt-1 min-h-10 w-full rounded-control border border-muted/70 px-3 text-sm text-ink"
            />
          </div>
          <div>
            <label htmlFor="addon-price" className="block text-xs font-semibold text-ink">
              Biaya tampil
            </label>
            <input
              id="addon-price"
              type="text"
              required
              value={newAddonPrice}
              onChange={(e) => setNewAddonPrice(e.target.value)}
              className="mt-1 min-h-10 w-full rounded-control border border-muted/70 px-3 text-sm text-ink"
            />
          </div>
          <div>
            <label htmlFor="addon-note" className="block text-xs font-semibold text-ink">
              Keterangan
            </label>
            <input
              id="addon-note"
              type="text"
              required
              value={newAddonNote}
              onChange={(e) => setNewAddonNote(e.target.value)}
              className="mt-1 min-h-10 w-full rounded-control border border-muted/70 px-3 text-sm text-ink"
            />
          </div>
          <button
            type="submit"
            className="min-h-10 rounded-control border-2 border-ink px-4 text-sm font-semibold text-ink hover:bg-ink hover:text-paper"
          >
            Tambah add-on
          </button>
        </form>
      </div>
    </div>
  );
}
