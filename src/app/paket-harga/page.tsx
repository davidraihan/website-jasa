import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/ui/PageHeader';

export const metadata: Metadata = createPageMetadata({
  title: 'Paket Harga Jasa Pembuatan Website',
  description:
    'Bandingkan paket Basic, Business, dan Premium. Harga, jumlah halaman, revisi, dan estimasi pengerjaan tertulis jelas.',
  path: '/paket-harga',
});

export default function PaketHargaPage() {
  return (
    <>
      <PageHeader
        title="Paket Harga Jasa Pembuatan Website"
        description="Pilihan paket transparan dengan ruang lingkup, estimasi waktu, dan jumlah revisi yang tertulis jelas."
      />
    </>
  );
}
