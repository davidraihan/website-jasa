import Link from 'next/link';
import { Check } from 'lucide-react';
import type { PricingPackage } from '@/types';
import { formatRupiah } from '@/lib/format';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/cn';

export interface PricingCardDiscount {
  code: string;
  amount: number;
  discountedPrice: number;
}

interface PricingCardProps {
  pkg: PricingPackage;
  variant?: 'summary' | 'full';
  discount?: PricingCardDiscount;
}

export function PricingCard({ pkg, discount }: PricingCardProps) {
  return (
    <div
      className={cn(
        'group relative flex flex-col justify-between rounded-panel bg-white p-6 sm:p-8 transition-all duration-200 ease-out hover:z-10 focus-within:z-10 motion-reduce:transition-none motion-reduce:hover:transform-none motion-safe:hover:-translate-y-1.5 motion-safe:focus-within:-translate-y-1.5',
        pkg.featured
          ? 'border-2 border-ink shadow-stamp hover:shadow-[10px_10px_0_0_var(--color-ink)] focus-within:shadow-[10px_10px_0_0_var(--color-ink)]'
          : 'border border-line hover:border-blueprint/80 hover:shadow-lg hover:shadow-blueprint/10 focus-within:border-blueprint/80 focus-within:shadow-lg focus-within:shadow-blueprint/10',
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-2xl font-bold text-ink">
            {pkg.name}
          </h3>
          {pkg.featured && (
            <Badge
              variant="featured"
              className="transition-transform duration-200 motion-safe:group-hover:scale-105"
            >
              Paling dipilih
            </Badge>
          )}
        </div>

        <p className="mt-2 min-h-12 text-sm text-muted">
          {pkg.tagline}
        </p>

        <div className="mt-6 border-t border-line/60 pt-6">
          {discount ? (
            <>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-display text-4xl font-bold tabular-nums text-ink">
                  {formatRupiah(discount.discountedPrice)}
                </span>
                <span className="text-base font-medium tabular-nums text-muted line-through">
                  {formatRupiah(pkg.price)}
                </span>
              </div>
              <p className="mt-1.5 text-xs font-semibold text-success">
                Hemat {formatRupiah(discount.amount)} dengan kode {discount.code}
              </p>
            </>
          ) : (
            <div className="flex items-baseline gap-1">
              <span className="font-display text-4xl font-bold tabular-nums text-ink">
                {formatRupiah(pkg.price)}
              </span>
            </div>
          )}
          <p className="mt-1 text-xs text-muted">
            {pkg.priceNote}
          </p>
        </div>

        <div className="mt-6 border-t border-line/60 pt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Fitur utama
          </p>
          <ul className="mt-4 space-y-3 text-sm text-ink">
            {pkg.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-blueprint" aria-hidden="true" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 pt-4">
        <Link
          href={`/pesan?paket=${pkg.id}`}
          className={cn(
            'flex min-h-11 w-full items-center justify-center rounded-control px-4 font-semibold transition-colors',
            pkg.featured
              ? 'bg-signal text-ink hover:bg-signal-soft'
              : 'border-2 border-ink text-ink hover:bg-ink hover:text-paper',
          )}
        >
          Pesan paket {pkg.name}
        </Link>
      </div>
    </div>
  );
}
