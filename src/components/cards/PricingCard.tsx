import { Check } from 'lucide-react';
import type { PricingPackage } from '@/types';
import { formatRupiah } from '@/lib/format';
import { buildWhatsAppUrl, waMessages } from '@/lib/whatsapp';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/cn';

interface PricingCardProps {
  pkg: PricingPackage;
  variant?: 'summary' | 'full';
}

export function PricingCard({ pkg }: PricingCardProps) {
  const whatsappUrl = buildWhatsAppUrl(waMessages.pricing(pkg.name));

  return (
    <div
      className={cn(
        'relative flex flex-col justify-between rounded-panel bg-white p-6 sm:p-8 transition-colors',
        pkg.featured
          ? 'border-2 border-ink shadow-stamp'
          : 'border border-line',
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-2xl font-bold text-ink">
            {pkg.name}
          </h3>
          {pkg.featured && (
            <Badge variant="featured">
              Paling dipilih
            </Badge>
          )}
        </div>

        <p className="mt-2 min-h-12 text-sm text-muted">
          {pkg.tagline}
        </p>

        <div className="mt-6 border-t border-line/60 pt-6">
          <div className="flex items-baseline gap-1">
            <span className="font-display text-4xl font-bold tabular-nums text-ink">
              {formatRupiah(pkg.price)}
            </span>
          </div>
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
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'flex min-h-11 w-full items-center justify-center rounded-control px-4 font-semibold transition-colors',
            pkg.featured
              ? 'bg-signal text-ink hover:bg-signal-soft'
              : 'border-2 border-ink text-ink hover:bg-ink hover:text-paper',
          )}
        >
          Pesan paket {pkg.name}
        </a>
      </div>
    </div>
  );
}
