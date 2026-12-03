import Image from 'next/image';
import { siteConfig } from '@/config/site';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-paper py-16 sm:py-24 lg:py-32">
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <Image
          src="/images/hero-banner.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[78%_center] sm:object-[72%_center] md:object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-paper/95 via-paper/85 to-transparent sm:from-paper/90 sm:via-paper/60 sm:to-transparent" />
      </div>

      <Container className="relative z-10">
        <div className="max-w-xl lg:max-w-2xl">
          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Website modern dan terjangkau untuk bisnis Anda
          </h1>
          <p className="mt-5 max-w-[48ch] text-lg leading-8 text-muted">
            {siteConfig.name} membuat website rapi, cepat, dan 100% responsif di ponsel. Pemesanan dan pantauan proyek langsung lewat website.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ButtonLink href="/pesan" variant="primary" size="lg">
              Pesan sekarang
            </ButtonLink>
            <ButtonLink href="/paket-harga" variant="secondary" size="lg">
              Lihat paket harga
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
