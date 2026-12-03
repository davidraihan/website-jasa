import { Suspense } from 'react';
import Link from 'next/link';
import { getPackages, getPromoSettings } from '@/lib/store-data';
import { Container } from '@/components/ui/Container';
import { PricingCard } from '@/components/cards/PricingCard';
import { PricingSectionContent } from '@/components/pricing/PricingSectionContent';

export async function PricingSummary() {
  const [packages, promo] = await Promise.all([getPackages(), getPromoSettings()]);

  return (
    <section id="paket" aria-labelledby="heading-paket" className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="heading-paket"
              className="font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl"
            >
              Paket dengan harga yang tertulis jelas
            </h2>
            <p className="mt-3 max-w-[60ch] text-lg text-muted">
              Pilihan paket transparan. Tanpa biaya tersembunyi yang baru muncul di akhir.
            </p>
          </div>
          <Link
            href="/paket-harga"
            className="font-semibold text-blueprint underline underline-offset-4 hover:text-ink"
          >
            Bandingkan semua fitur
          </Link>
        </div>

        <div className="mt-12">
          <Suspense
            fallback={
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                {packages.map((pkg) => (
                  <PricingCard key={pkg.id} pkg={pkg} variant="summary" />
                ))}
              </div>
            }
          >
            <PricingSectionContent
              packages={packages}
              promoEnabled={promo.enabled}
              promoDurationDays={promo.durationDays}
              variant="summary"
              nextPath="/#paket"
            />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
