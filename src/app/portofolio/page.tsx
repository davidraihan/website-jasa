import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/ui/PageHeader';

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
        description="Contoh hasil pengerjaan website untuk berbagai kebutuhan bisnis dan organisasi."
      />
    </>
  );
}
