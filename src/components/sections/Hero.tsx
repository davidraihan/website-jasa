import { siteConfig } from '@/config/site';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { buildWhatsAppUrl, waMessages } from '@/lib/whatsapp';
import { HeroBlueprint } from './HeroBlueprint';

export function Hero() {
  return (
    <section className="bg-blueprint-grid border-b border-line pt-12 pb-16 sm:pt-20 sm:pb-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Text Content */}
          <div className="lg:col-span-7">
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Website yang membuat calon pelanggan langsung menghubungi Anda
            </h1>
            <p className="mt-6 max-w-[60ch] text-lg leading-8 text-muted">
              {siteConfig.name} membuat company profile, landing page, dan website katalog untuk UMKM, startup, dan perusahaan. Harga tertulis jelas, jadwal disepakati di awal, dan semua bisa dibicarakan lewat WhatsApp.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink
                href={buildWhatsAppUrl(waMessages.general)}
                variant="primary"
                size="lg"
                external
              >
                Chat via WhatsApp
              </ButtonLink>
              <ButtonLink
                href="/paket-harga"
                variant="secondary"
                size="lg"
              >
                Lihat paket harga
              </ButtonLink>
            </div>

            <p className="mt-4 text-sm text-muted">
              Konsultasi awal tanpa biaya.
            </p>
          </div>

          {/* Blueprint Graphic */}
          <div className="lg:col-span-5">
            <HeroBlueprint />
          </div>
        </div>
      </Container>
    </section>
  );
}
