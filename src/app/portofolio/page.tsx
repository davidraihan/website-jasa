import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { getPortfolioItems } from '@/lib/store-data';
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

export default async function PortofolioPage() {
  const portfolioItems = await getPortfolioItems();

  return (
    <>
      <PageHeader
        title="Portofolio Website"
        description="Contoh konsep dan struktur website yang kami kerjakan untuk berbagai jenis bidang usaha."
      />

      <section id="galeri-portofolio" aria-label="Daftar portofolio" className="py-16 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {portfolioItems.map((item) => (
              <PortfolioCard key={item.id} item={item} />
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner
        title="Ingin website dengan standar serupa?"
        description="Diskusikan kebutuhan brand Anda sekarang. Kami rancang tampilan yang rapi, cepat, dan mudah dioperasikan."
        primary={{
          label: 'Pesan website',
          href: '/pesan',
        }}
        secondary={{
          label: 'Kirim formulir konsultasi',
          href: '/kontak',
        }}
      />
    </>
  );
}
