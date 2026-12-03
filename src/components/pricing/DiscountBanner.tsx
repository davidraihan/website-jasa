'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, Copy } from 'lucide-react';
import type { PricingPackage } from '@/types';
import type { AuthUser } from '@/lib/auth';
import { getPackageDiscount, isClaimActive, type DiscountClaimView } from '@/lib/discounts';
import { formatDateId, formatRupiah } from '@/lib/format';

interface DiscountBannerProps {
  user: AuthUser | null;
  claim: DiscountClaimView | null;
  packages: PricingPackage[];
  promoEnabled: boolean;
  promoDurationDays: number;
  nextPath: string;
  onClaimed: (claim: DiscountClaimView) => void;
}

export function DiscountBanner({
  user,
  claim,
  packages,
  promoEnabled,
  promoDurationDays,
  nextPath,
  onClaimed,
}: DiscountBannerProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const maxDiscount = packages.reduce(
    (max, pkg) => Math.max(max, getPackageDiscount(pkg.id, pkg.discountAmount)),
    0,
  );

  if (!promoEnabled && (!claim || !isClaimActive(claim))) {
    return null;
  }

  const handleClaim = async () => {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/discounts/claim', { method: 'POST' });
      const result = await res.json();
      if (!res.ok || !result.ok) {
        setError(result.message || 'Gagal mengklaim diskon.');
        return;
      }
      onClaimed(result.claim);
    } catch {
      setError('Terjadi gangguan jaringan. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (!user) {
    return (
      <div className="mb-8 flex flex-col gap-4 rounded-panel border border-line bg-mist/40 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-ink">
            Potongan hingga {formatRupiah(maxDiscount)} tersedia untuk akun terdaftar
          </p>
          <p className="mt-1 text-sm text-muted">
            Masuk dengan email untuk mengklaim voucher diskon (1 kali per akun, berlaku {promoDurationDays} hari).
          </p>
        </div>
        <Link
          href={`/masuk?next=${encodeURIComponent(nextPath)}`}
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-control border-2 border-ink px-5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
        >
          Masuk untuk klaim
        </Link>
      </div>
    );
  }

  if (!claim) {
    const summaryText = packages
      .map((pkg) => `${pkg.name} ${formatRupiah(getPackageDiscount(pkg.id, pkg.discountAmount))}`)
      .join(', ');

    return (
      <div className="mb-8 rounded-panel border border-blueprint/40 bg-blueprint-50 p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-ink">
              Voucher diskon siap diklaim untuk {user.email}
            </p>
            <p className="mt-1 text-sm text-muted">
              Potongan: {summaryText} (berlaku {promoDurationDays} hari).
            </p>
          </div>
          <button
            type="button"
            disabled={loading}
            onClick={handleClaim}
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-control bg-signal px-5 text-sm font-semibold text-ink transition-colors hover:bg-signal-soft disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Mengklaim…' : 'Klaim diskon'}
          </button>
        </div>
        {error && (
          <p role="alert" className="mt-3 text-sm font-medium text-danger">
            {error}
          </p>
        )}
      </div>
    );
  }

  if (isClaimActive(claim)) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="mb-8 flex flex-col gap-4 rounded-panel border border-success/40 bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <p className="text-sm font-semibold text-ink">
            Voucher diskon aktif untuk {user.email}
          </p>
          <p className="mt-1 text-sm text-muted">
            Berlaku hingga {formatDateId(claim.expiresAt)}. Potongan otomatis terpasang saat memesan paket.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <code className="rounded-control border border-line bg-mist/60 px-3 py-2 font-mono text-sm font-bold text-ink">
            {claim.code}
          </code>
          <button
            type="button"
            onClick={() => handleCopy(claim.code)}
            aria-label="Salin kode voucher"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-control border border-line px-3 text-sm font-medium text-ink transition-colors hover:bg-mist"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-success" aria-hidden="true" />
                <span>Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-muted" aria-hidden="true" />
                <span>Salin</span>
              </>
            )}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-8 rounded-panel border border-line bg-mist/40 p-5">
      <p className="text-sm font-semibold text-ink">
        Masa berlaku voucher {claim.code} telah berakhir pada {formatDateId(claim.expiresAt)}.
      </p>
      <p className="mt-1 text-sm text-muted">
        Promo klaim 1 kali per akun sudah digunakan.
      </p>
    </div>
  );
}
