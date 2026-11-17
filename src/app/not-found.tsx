import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { buildWhatsAppUrl, waMessages } from '@/lib/whatsapp';

export default function NotFound() {
  return (
    <div className="py-24 sm:py-32">
      <Container className="text-left">
        <p className="font-display text-base font-semibold text-blueprint">404</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-4 max-w-[60ch] text-lg leading-8 text-muted">
          Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <ButtonLink href="/" variant="primary">
            Kembali ke Beranda
          </ButtonLink>
          <ButtonLink
            href={buildWhatsAppUrl(waMessages.general)}
            variant="secondary"
            external
          >
            Chat via WhatsApp
          </ButtonLink>
        </div>
      </Container>
    </div>
  );
}
