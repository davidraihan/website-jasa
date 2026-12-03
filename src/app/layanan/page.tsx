import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import { processSteps } from '@/content/process';
import { getServices } from '@/lib/store-data';
import { PageHeader } from '@/components/ui/PageHeader';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { ProcessSteps } from '@/components/sections/ProcessSteps';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: 'Layanan Pembuatan Website',
  description:
    'Pilihan layanan pembuatan website: company profile, landing page, katalog produk, website personal, redesign, dan perawatan.',
  path: '/layanan',
});

export default async function LayananPage() {
  const services = await getServices();

  const servicesJsonLd = {
    '@context': 'https://schema.org',
    '@graph': services.map((s) => ({
      '@type': 'Service',
      name: s.title,
      description: s.summary,
      serviceType: 'Pembuatan website',
      areaServed: { '@type': 'Country', name: 'Indonesia' },
      provider: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
      url: `${siteConfig.url}/layanan`,
    })),
  };

  return (
    <>
      <JsonLd data={servicesJsonLd} />

      <PageHeader
        title="Layanan Pembuatan Website"
        description="Pilihan layanan pembuatan website: company profile, landing page, katalog produk, website personal, redesign, dan perawatan."
      />

      <ServicesGrid services={services} variant="detailed" showHeading={false} />

      <ProcessSteps
        steps={processSteps}
        heading="Cara kami bekerja di setiap proyek"
        id="cara-kerja"
      />

      <CtaBanner
        title="Punya kebutuhan spesifik untuk website Anda?"
        description="Pilih paket yang sesuai atau kirim detail rencana Anda untuk kami tinjau."
        primary={{
          label: 'Pesan website',
          href: '/pesan',
        }}
        secondary={{
          label: 'Isi formulir kontak',
          href: '/kontak',
        }}
      />
    </>
  );
}
