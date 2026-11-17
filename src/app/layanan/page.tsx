import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/ui/PageHeader';

export const metadata: Metadata = createPageMetadata({
  title: 'Layanan Pembuatan Website',
  description:
    'Pilihan layanan pembuatan website: company profile, landing page, katalog produk, website personal, redesign, dan perawatan.',
  path: '/layanan',
});

export default function LayananPage() {
  return (
    <>
      <PageHeader
        title="Layanan Pembuatan Website"
        description="Pilihan layanan pembuatan website sesuai tahap dan kebutuhan bisnis Anda."
      />
    </>
  );
}
