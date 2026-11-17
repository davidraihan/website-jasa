import { ReceiptText, Smartphone, Search, MessageSquare } from 'lucide-react';
import type { ValueProp } from '@/types';
import { Container } from '@/components/ui/Container';

interface ValuePropositionProps {
  items: ValueProp[];
}

const iconMap = {
  receipt: ReceiptText,
  smartphone: Smartphone,
  search: Search,
  message: MessageSquare,
};

export function ValueProposition({ items }: ValuePropositionProps) {
  return (
    <section id="keunggulan" aria-labelledby="heading-keunggulan" className="py-16 sm:py-24">
      <Container>
        <div className="max-w-[65ch]">
          <h2 id="heading-keunggulan" className="font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
            Dibuat agar mudah dipahami dan mudah dihubungi
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {items.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <div key={item.id} className="border-t-2 border-ink pt-5">
                <div className="flex items-center gap-3">
                  <Icon className="h-6 w-6 text-blueprint" aria-hidden="true" />
                  <h3 className="font-display text-xl font-semibold leading-snug text-ink">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-base leading-7 text-muted max-w-prose">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
