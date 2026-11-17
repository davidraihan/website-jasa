import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import { buildWhatsAppUrl, waMessages } from '@/lib/whatsapp';
import { valueProps } from '@/content/value-props';
import { services } from '@/content/services';
import { processSteps } from '@/content/process';
import { Hero } from '@/components/sections/Hero';
import { ValueProposition } from '@/components/sections/ValueProposition';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { ProcessSteps } from '@/components/sections/ProcessSteps';
import { PricingSummary } from '@/components/sections/PricingSummary';
import { Testimonials } from '@/components/sections/Testimonials';
import { FaqSection } from '@/components/sections/FaqSection';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: `Jasa Pembuatan Website Profesional | ${siteConfig.name}`,
  description:
    'Jasa pembuatan company profile, landing page, dan website katalog untuk UMKM, startup, dan perusahaan. Harga jelas, konsultasi via WhatsApp.',
  path: '/',
  absoluteTitle: true,
});

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.name,
  url: siteConfig.url,
  email: siteConfig.email,
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationJsonLd} />

      {/* 1. Hero */}
      <Hero />

      {/* 2. Keunggulan */}
      <ValueProposition items={valueProps} />

      {/* 3. Daftar layanan */}
      <ServicesGrid services={services} variant="compact" />

      {/* 4. Proses kerja */}
      <ProcessSteps steps={processSteps} />

      {/* 5. Paket harga ringkas */}
      <PricingSummary />

      {/* 6. Testimoni */}
      <Testimonials />

      {/* 7. FAQ */}
      <FaqSection />

      {/* 8. CTA akhir */}
      <CtaBanner
        title="Siap membahas website Anda?"
        description="Ceritakan kebutuhan Anda. Kami balas dengan saran paket dan estimasi waktu."
        primary={{
          label: 'Konsultasi via WhatsApp',
          href: buildWhatsAppUrl(waMessages.general),
          external: true,
        }}
        secondary={{
          label: 'Isi formulir',
          href: '/kontak',
        }}
      />
    </>
  );
}
