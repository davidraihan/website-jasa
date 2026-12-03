import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import { valueProps } from '@/content/value-props';
import { processSteps } from '@/content/process';
import { getFaqs, getServices } from '@/lib/store-data';
import { Hero } from '@/components/sections/Hero';
import { ValueProposition } from '@/components/sections/ValueProposition';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { ProcessSteps } from '@/components/sections/ProcessSteps';
import { PricingSummary } from '@/components/sections/PricingSummary';
import { FaqSection } from '@/components/sections/FaqSection';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = createPageMetadata({
  title: `Jasa Pembuatan Website Profesional | ${siteConfig.name}`,
  description:
    'Jasa pembuatan company profile, landing page, dan website katalog untuk UMKM, startup, dan perusahaan. Harga jelas, pemesanan langsung di website.',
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

export default async function HomePage() {
  const [services, faqs] = await Promise.all([getServices(), getFaqs()]);
  const preferredIds = ['waktu', 'persiapan', 'domain-hosting', 'pembayaran'];
  const pickedFaqs = faqs.filter((f) => preferredIds.includes(f.id));
  const homeFaqs = pickedFaqs.length >= 4 ? pickedFaqs.slice(0, 4) : faqs.slice(0, 4);

  return (
    <>
      <JsonLd data={organizationJsonLd} />

      <Hero />

      <ValueProposition items={valueProps} />

      <ServicesGrid services={services.slice(0, 3)} variant="compact" />

      <ProcessSteps steps={processSteps} />

      <PricingSummary />

      <FaqSection items={homeFaqs} />

      <CtaBanner
        title="Siap membahas website Anda?"
        description="Pilih paket atau kirim ringkasan kebutuhan Anda. Tim kami langsung memproses pesanan Anda."
        primary={{
          label: 'Pesan website',
          href: '/pesan',
        }}
        secondary={{
          label: 'Isi formulir',
          href: '/kontak',
        }}
      />
    </>
  );
}
