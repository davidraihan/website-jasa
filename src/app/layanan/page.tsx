import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import { buildWhatsAppUrl, waMessages } from '@/lib/whatsapp';
import { services } from '@/content/services';
import { processSteps } from '@/content/process';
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

export default function LayananPage() {
  return (
    <>
      <JsonLd data={servicesJsonLd} />

      <PageHeader
        title="Layanan Pembuatan Website"
        description="Pilihan layanan pembuatan website: company profile, landing page, katalog produk, website personal, redesign, dan perawatan."
      />

      {/* Services Grid (detailed) */}
      <ServicesGrid services={services} variant="detailed" showHeading={false} />

      {/* Process Steps */}
      <ProcessSteps
        steps={processSteps}
        heading="Cara kami bekerja di setiap proyek"
        id="cara-kerja"
      />

      {/* CTA Banner */}
      <CtaBanner
        title="Punya kebutuhan spesifik untuk website Anda?"
        description="Konsultasikan ide Anda bersama kami. Kami bantu tentukan arsitektur dan format website yang paling efektif."
        primary={{
          label: 'Chat via WhatsApp',
          href: buildWhatsAppUrl(waMessages.general),
          external: true,
        }}
        secondary={{
          label: 'Isi formulir kontak',
          href: '/kontak',
        }}
      />
    </>
  );
}
