import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { buildWhatsAppUrl, waMessages } from '@/lib/whatsapp';
import { pricingPackages, comparisonRows, addOns } from '@/content/packages';
import { faqs } from '@/content/faqs';
import { PageHeader } from '@/components/ui/PageHeader';
import { Container } from '@/components/ui/Container';
import { PricingCard } from '@/components/cards/PricingCard';
import { PricingComparisonTable } from '@/components/pricing/PricingComparisonTable';
import { AddOnTable } from '@/components/pricing/AddOnTable';
import { FaqSection } from '@/components/sections/FaqSection';
import { CtaBanner } from '@/components/sections/CtaBanner';

export const metadata: Metadata = createPageMetadata({
  title: 'Paket Harga Jasa Pembuatan Website',
  description:
    'Bandingkan paket Basic, Business, dan Premium. Harga, jumlah halaman, revisi, dan estimasi pengerjaan tertulis jelas.',
  path: '/paket-harga',
});

const pricingFaqs = faqs.filter((f) =>
  ['waktu', 'domain-hosting', 'revisi', 'pembayaran'].includes(f.id),
);

export default function PaketHargaPage() {
  return (
    <>
      <PageHeader
        title="Paket Harga Jasa Pembuatan Website"
        description="Pilihan paket transparan dengan ruang lingkup, estimasi waktu, dan jumlah revisi yang tertulis jelas."
      />

      {/* 3 Pricing Cards */}
      <section id="daftar-paket" aria-labelledby="heading-daftar-paket" className="py-16 sm:py-24">
        <Container>
          <h2 id="heading-daftar-paket" className="sr-only">
            Pilihan paket harga website
          </h2>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {pricingPackages.map((pkg) => (
              <PricingCard key={pkg.id} pkg={pkg} variant="full" />
            ))}
          </div>

          {/* Catatan Harga */}
          <div className="mt-8 rounded-panel border border-line bg-mist/30 p-4 sm:p-6 text-sm text-muted">
            <p className="font-semibold text-ink">Catatan penting seputar harga:</p>
            <p className="mt-1 leading-relaxed">
              Seluruh harga yang tertera di halaman ini merupakan acuan awal (placeholder). Biaya akhir, rincian teknis, dan jadwal pengerjaan akan disepakati secara tertulis di dalam dokumen penawaran resmi sebelum pengerjaan dimulai.
            </p>
          </div>
        </Container>
      </section>

      {/* Comparison Table Section */}
      <section id="perbandingan" aria-labelledby="heading-perbandingan" className="border-t border-line bg-mist/20 py-16 sm:py-24">
        <Container>
          <div className="max-w-[65ch]">
            <h2
              id="heading-perbandingan"
              className="font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl"
            >
              Perbandingan fitur antar paket
            </h2>
            <p className="mt-3 text-lg text-muted">
              Bandingkan fitur, dukungan teknis, dan ruang lingkup tiap paket secara rinci.
            </p>
          </div>

          <div className="mt-10">
            <PricingComparisonTable packages={pricingPackages} rows={comparisonRows} />
          </div>
        </Container>
      </section>

      {/* Add-on Table Section */}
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

      {/* FAQ Section with 4 questions */}
      <FaqSection
        items={pricingFaqs}
        heading="Pertanyaan seputar paket & pembayaran"
        description="Informasi mengenai estimasi pengerjaan, domain, hosting, dan mekanisme revisi paket."
        id="faq-paket"
      />

      {/* CTA Banner */}
      <CtaBanner
        title="Butuh solusi atau fitur khusus?"
        description="Ceritakan rencana proyek website Anda. Kami siap memberikan saran paket atau membuat penawaran khusus."
        primary={{
          label: 'Konsultasi via WhatsApp',
          href: buildWhatsAppUrl(waMessages.general),
          external: true,
        }}
        secondary={{
          label: 'Isi formulir konsultasi',
          href: '/kontak',
        }}
      />
    </>
  );
}
