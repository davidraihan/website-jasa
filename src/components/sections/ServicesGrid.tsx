import Link from 'next/link';
import type { Service } from '@/types';
import { Container } from '@/components/ui/Container';
import { ServiceCard } from '@/components/cards/ServiceCard';

interface ServicesGridProps {
  services: Service[];
  variant?: 'compact' | 'detailed';
  showHeading?: boolean;
}

export function ServicesGrid({
  services,
  variant = 'compact',
  showHeading = true,
}: ServicesGridProps) {
  return (
    <section id="layanan" aria-labelledby="heading-layanan" className="py-16 sm:py-24">
      <Container>
        {showHeading && (
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2
                id="heading-layanan"
                className="font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl"
              >
                Jenis website yang kami kerjakan
              </h2>
              <p className="mt-3 max-w-[60ch] text-lg text-muted">
                Pilihan solusi website yang dirancang sesuai tujuan bisnis Anda.
              </p>
            </div>
            {variant === 'compact' && (
              <Link
                href="/layanan"
                className="font-semibold text-blueprint underline underline-offset-4 hover:text-ink"
              >
                Lihat semua layanan
              </Link>
            )}
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} variant={variant} />
          ))}
        </div>
      </Container>
    </section>
  );
}
