import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import { PageHeader } from '@/components/ui/PageHeader';

export const metadata: Metadata = createPageMetadata({
  title: 'Tentang Kami',
  description: `Kenali tim ${siteConfig.name}, cara kami bekerja, dan standar kualitas yang kami pegang di setiap proyek website.`,
  path: '/tentang',
});

export default function TentangPage() {
  return (
    <>
      <PageHeader
        title="Tentang Kami"
        description={`Kenali tim ${siteConfig.name}, cara kami bekerja, dan standar kualitas yang kami pegang di setiap proyek.`}
      />
    </>
  );
}
