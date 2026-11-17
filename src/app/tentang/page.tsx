import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import { buildWhatsAppUrl, waMessages } from '@/lib/whatsapp';
import { aboutContent } from '@/content/about';
import { PageHeader } from '@/components/ui/PageHeader';
import { Container } from '@/components/ui/Container';
import { CtaBanner } from '@/components/sections/CtaBanner';

export const metadata: Metadata = createPageMetadata({
  title: 'Tentang Kami',
  description: `Kenali tim ${siteConfig.name}, cara kami bekerja, dan standar kualitas yang kami pegang di setiap proyek website.`,
  path: '/tentang',
});

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function TentangPage() {
  return (
    <>
      <PageHeader
        title={aboutContent.title}
        description={aboutContent.description}
      />

      {/* Story / Intro Paragraphs */}
      <section id="cerita" aria-labelledby="heading-cerita" className="py-16 sm:py-20 border-b border-line">
        <Container>
          <div className="max-w-[65ch]">
            <h2 id="heading-cerita" className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Fokus pada kejelasan dan kemudahan calon pelanggan Anda
            </h2>
            <div className="mt-6 space-y-4 text-base leading-8 text-muted">
              {aboutContent.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 3 Work Values (dibatasi garis atas, bukan kartu) */}
      <section id="nilai-kerja" aria-labelledby="heading-nilai" className="py-16 sm:py-20 border-b border-line">
        <Container>
          <div className="max-w-[65ch]">
            <h2 id="heading-nilai" className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Nilai yang kami pegang
            </h2>
            <p className="mt-2 text-base text-muted">
              Tiga prinsip utama yang mendasari setiap keputusan desain dan teknis kami.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
            {aboutContent.values.map((v) => (
              <div key={v.title} className="border-t-2 border-ink pt-5">
                <h3 className="font-display text-xl font-semibold leading-snug text-ink">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Team Section (Avatar inisial dalam lingkaran, tanpa foto) */}
      <section id="tim" aria-labelledby="heading-tim" className="py-16 sm:py-20 border-b border-line bg-mist/30">
        <Container>
          <div className="max-w-[65ch]">
            <h2 id="heading-tim" className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Tim di balik {siteConfig.name}
            </h2>
            <p className="mt-2 text-base text-muted">
              Tim terpadu yang menggabungkan keahlian desain antarmuka, arsitektur web modern, dan manajemen proyek.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {aboutContent.team.map((member) => (
              <div
                key={member.name}
                className="flex items-center gap-4 rounded-panel border border-line bg-white p-5"
              >
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line bg-mist font-display text-base font-bold text-ink"
                >
                  {getInitials(member.name)}
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {member.name}
                  </h3>
                  <p className="text-xs text-muted">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Standar yang kami pegang */}
      <section id="standar" aria-labelledby="heading-standar" className="py-16 sm:py-20 border-b border-line">
        <Container>
          <div className="max-w-[65ch]">
            <h2 id="heading-standar" className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Standar kualitas teknis
            </h2>
            <p className="mt-2 text-base text-muted">
              Kami tidak mengorbankan performa, aksesibilitas, dan kerapian teknis demi efek visual semata.
            </p>

            <ul className="mt-8 space-y-4 text-base text-ink">
              {aboutContent.standards.map((std) => (
                <li key={std} className="flex items-start gap-3">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-blueprint" aria-hidden="true" />
                  <span>{std}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* CTA Banner */}
      <CtaBanner
        title="Ingin bekerja sama dengan tim kami?"
        description="Ceritakan rencana proyek Anda. Kami siap memberikan masukan objektif dan penawaran transparan."
        primary={{
          label: 'Mulai percakapan di WhatsApp',
          href: buildWhatsAppUrl(waMessages.general),
          external: true,
        }}
        secondary={{
          label: 'Isi formulir konsultasi',
          href: '/kontak',
        }}
      />
    </>
  );
}
