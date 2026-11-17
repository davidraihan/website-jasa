import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { buildWhatsAppUrl, waMessages } from '@/lib/whatsapp';
import { portfolioItems } from '@/content/portfolio';
import { PageHeader } from '@/components/ui/PageHeader';
import { Container } from '@/components/ui/Container';
import { PortfolioCard } from '@/components/cards/PortfolioCard';
import { CtaBanner } from '@/components/sections/CtaBanner';

export const metadata: Metadata = createPageMetadata({
  title: 'Portofolio Website',
  description:
    'Contoh website yang pernah kami kerjakan untuk berbagai jenis usaha, dari company profile sampai landing page kampanye.',
  path: '/portofolio',
});

export default function PortofolioPage() {
  return (
    <>
      <PageHeader
        title="Portofolio Website"
        description="Contoh konsep dan struktur website yang kami kerjakan untuk berbagai jenis bidang usaha."
      />

      {/* Portfolio Grid */}
      <section id="galeri-portofolio" aria-labelledby="heading-portofolio" className="py-16 sm:py-24">
        <Container>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
            <div>
              <h2
                id="heading-portofolio"
                className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
              >
                Karya & studi kasus contoh
              </h2>
              <p className="mt-2 text-base text-muted">
                Semua item di bawah merupakan data contoh (mockup) untuk mengilustrasikan pendekatan desain dan struktur halaman.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {portfolioItems.map((item) => (
              <PortfolioCard key={item.id} item={item} />
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Banner */}
      <CtaBanner
        title="Ingin website dengan standar serupa?"
        description="Diskusikan kebutuhan brand Anda sekarang. Kami rancang tampilan yang rapi, cepat, dan mudah dioperasikan."
        primary={{
          label: 'Mulai via WhatsApp',
          href: buildWhatsAppUrl(waMessages.general),
          external: true,
        }}
        secondary={{
          label: 'Kirim formulir konsultasi',
          href: '/kontak',
        }}
      />
    </>
  );
}
