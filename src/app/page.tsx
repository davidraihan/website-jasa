import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = createPageMetadata({
  title: `Jasa Pembuatan Website Profesional | ${siteConfig.name}`,
  description:
    'Jasa pembuatan company profile, landing page, dan website katalog untuk UMKM, startup, dan perusahaan. Harga jelas, konsultasi via WhatsApp.',
  path: '/',
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <div className="py-16">
      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
          Website yang membuat calon pelanggan langsung menghubungi Anda
        </h1>
      </div>
    </div>
  );
}
