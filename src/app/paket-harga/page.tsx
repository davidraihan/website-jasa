import { Suspense } from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { comparisonRows } from '@/content/packages';
import { getAddOns, getFaqs, getPackages, getPromoSettings } from '@/lib/store-data';
import { PageHeader } from '@/components/ui/PageHeader';
import { Container } from '@/components/ui/Container';
import { PricingCard } from '@/components/cards/PricingCard';
import { PricingSectionContent } from '@/components/pricing/PricingSectionContent';
import { PricingComparisonTable } from '@/components/pricing/PricingComparisonTable';
import { AddOnTable } from '@/components/pricing/AddOnTable';
import { FaqSection } from '@/components/sections/FaqSection';
import { CtaBanner } from '@/components/sections/CtaBanner';

export const metadata: Metadata = createPageMetadata({
  title: 'Paket Harga Jasa Pembuatan Website',
  description:
    'Bandingkan paket Starter, Kreator & Olshop, dan Organisasi & Pro. Harga, jumlah halaman, revisi, dan estimasi pengerjaan tertulis jelas.',
  path: '/paket-harga',
});

export default async function PaketHargaPage() {
  const [packages, addOns, promo, allFaqs] = await Promise.all([
    getPackages(),
    getAddOns(),
    getPromoSettings(),
    getFaqs(),
  ]);

  const preferredIds = ['waktu', 'domain-hosting', 'revisi', 'pembayaran'];
  const picked = allFaqs.filter((f) => preferredIds.includes(f.id));
  const pricingFaqs = picked.length > 0 ? picked : allFaqs.slice(0, 4);

  return (
    <>
      <PageHeader
        title="Paket Harga Jasa Pembuatan Website"
        description="Pilihan paket transparan dengan ruang lingkup, estimasi waktu, dan jumlah revisi yang tertulis jelas."
      />

      <section id="daftar-paket" aria-labelledby="heading-daftar-paket" className="py-16 sm:py-24">
        <Container>
          <h2 id="heading-daftar-paket" className="sr-only">
            Pilihan paket harga website
          </h2>
          <Suspense
            fallback={
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                {packages.map((pkg) => (
                  <PricingCard key={pkg.id} pkg={pkg} variant="full" />
                ))}
              </div>
            }
          >
            <PricingSectionContent
              packages={packages}
              promoEnabled={promo.enabled}
              promoDurationDays={promo.durationDays}
              variant="full"
              nextPath="/paket-harga"
            />
          </Suspense>

          <p className="mt-8 text-sm text-muted">
            Biaya akhir, rincian teknis, dan jadwal pengerjaan disepakati tertulis sebelum pengerjaan dimulai.
          </p>
        </Container>
      </section>

      <section id="perbandingan" aria-labelledby="heading-perbandingan" className="border-t border-line bg-mist/20 py-16 sm:py-24">
        <Container>
          <div className="max-w-[65ch]">
            <h2
              id="heading-perbandingan"
              className="font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl"
            >
              Perbandingan fitur antar paket
            </h2>
            <p className="mt-3 text-base text-muted">
              Semua paket sudah responsif di HP, dilengkapi meta SEO dasar, dan dioptimasi kecepatannya.
            </p>
          </div>

          <div className="mt-10">
            <PricingComparisonTable packages={packages} rows={comparisonRows} />
          </div>
        </Container>
      </section>

      <section id="add-on" aria-labelledby="heading-addon" className="border-t border-line py-16 sm:py-24">
        <Container>
          <div className="max-w-[65ch]">
            <h2
              id="heading-addon"
              className="font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl"
            >
              Layanan tambahan (Add-on)
            </h2>
            <p className="mt-3 text-lg text-muted">
              Kebutuhan tambahan di luar paket dapat dipilih sesuai keperluan usaha Anda.
            </p>
          </div>

          <div className="mt-10">
            <AddOnTable items={addOns} />
          </div>
        </Container>
      </section>

      <FaqSection
        items={pricingFaqs}
        heading="Pertanyaan seputar paket & pembayaran"
        description="Informasi mengenai estimasi pengerjaan, domain, hosting, dan mekanisme revisi paket."
        id="faq-paket"
      />

      <CtaBanner
        title="Butuh solusi atau fitur khusus?"
        description="Ceritakan rencana proyek website Anda. Kami siap memberikan saran paket atau membuat penawaran khusus."
        primary={{
          label: 'Pesan website',
          href: '/pesan',
        }}
        secondary={{
          label: 'Isi formulir konsultasi',
          href: '/kontak',
        }}
      />
    </>
  );
}
