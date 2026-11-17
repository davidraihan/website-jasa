import type { Metadata } from 'next';
import { MessageCircle, Mail, Clock, MapPin } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import { buildWhatsAppUrl, waMessages } from '@/lib/whatsapp';
import { PageHeader } from '@/components/ui/PageHeader';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { ContactForm } from '@/components/contact/ContactForm';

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

      <section id="kontak-langsung" aria-labelledby="heading-kontak-langsung" className="py-16 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Hubungi Langsung */}
            <div className="lg:col-span-5">
              <h2
                id="heading-kontak-langsung"
                className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
              >
                Hubungi langsung
              </h2>
              <p className="mt-3 text-base leading-7 text-muted">
                Untuk pertanyaan singkat atau respon tercepat, silakan hubungi kami langsung via WhatsApp atau email resmi kami.
              </p>

              {/* WhatsApp Callout */}
              <div className="mt-8 rounded-panel border-2 border-ink bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-wa text-white">
                    <MessageCircle className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink">
                      WhatsApp Resmi
                    </h3>
                    <p className="text-sm font-semibold text-wa">
                      {siteConfig.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <div className="mt-5">
                  <ButtonLink
                    href={buildWhatsAppUrl(waMessages.general)}
                    variant="primary"
                    className="w-full"
                    external
                  >
                    Chat via WhatsApp
                  </ButtonLink>
                </div>
              </div>

              {/* Details List */}
              <div className="mt-8 space-y-6 rounded-panel border border-line bg-mist/30 p-6 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-blueprint" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-ink">Email</span>
                    <p className="mt-0.5">
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="text-blueprint underline underline-offset-4 hover:text-ink"
                      >
                        {siteConfig.email}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-blueprint" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-ink">Jam Operasional</span>
                    <p className="mt-0.5 text-muted">{siteConfig.hours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-blueprint" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-ink">Alamat</span>
                    <p className="mt-0.5 text-muted">{siteConfig.address}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl mb-6">
                Formulir konsultasi
              </h2>
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
