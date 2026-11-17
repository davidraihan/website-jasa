import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import { PageHeader } from '@/components/ui/PageHeader';

export const metadata: Metadata = createPageMetadata({
  title: 'Hubungi Kami',
  description: `Ceritakan kebutuhan website Anda. Hubungi ${siteConfig.name} lewat WhatsApp, email, atau formulir konsultasi.`,
  path: '/kontak',
});

export default function KontakPage() {
  return (
    <>
      <PageHeader
        title="Hubungi Kami"
        description="Ceritakan rencana proyek website Anda. Kami siap memberikan saran dan estimasi waktu terbaik."
      />
    </>
  );
}
