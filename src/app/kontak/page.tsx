import { Suspense } from 'react';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import { Mail, Clock, MapPin, ClipboardList } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import { getCurrentAuth } from '@/lib/auth';
import { isClaimActive } from '@/lib/discounts';
import { PageHeader } from '@/components/ui/PageHeader';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { ContactForm } from '@/components/contact/ContactForm';

export const metadata: Metadata = createPageMetadata({
  title: 'Hubungi Kami',
  description: `Ceritakan kebutuhan website Anda. Hubungi ${siteConfig.name} lewat email atau formulir konsultasi langsung.`,
  path: '/kontak',
});

async function ContactFormWithAuth() {
  await connection();
  const auth = await getCurrentAuth();
  const activeVoucherCode = auth?.claim && isClaimActive(auth.claim) ? auth.claim.code : undefined;
  return (
    <ContactForm
      initialEmail={auth?.user.email}
      initialName={auth?.user.name}
      activeVoucherCode={activeVoucherCode}
    />
  );
}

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
            <div className="lg:col-span-5">
              <h2
                id="heading-kontak-langsung"
                className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
              >
                Pesan atau konsultasi langsung
              </h2>
              <p className="mt-3 text-base leading-7 text-muted">
                Jika Anda sudah menentukan paket, buat pesanan langsung di sistem agar diproses lebih cepat oleh tim kami.
              </p>

              <div className="mt-8 rounded-panel border border-line bg-white p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blueprint-50 text-blueprint">
                    <ClipboardList className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink">
                      Pemesanan Paket Website
                    </h3>
                    <p className="text-sm text-muted">
                      Status dapat dipantau dari akun Anda
                    </p>
                  </div>
                </div>
                <div className="mt-5">
                  <ButtonLink href="/pesan" variant="primary" className="w-full">
                    Buat pesanan paket
                  </ButtonLink>
                </div>
              </div>

              <div className="mt-8 space-y-4 text-sm">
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

            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl mb-6">
                Formulir konsultasi
              </h2>
              <Suspense fallback={<ContactForm />}>
                <ContactFormWithAuth />
              </Suspense>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
