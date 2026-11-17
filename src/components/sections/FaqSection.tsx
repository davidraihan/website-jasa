import { faqs as defaultFaqs } from '@/content/faqs';
import type { FaqItem } from '@/types';
import { Container } from '@/components/ui/Container';
import { FaqAccordion } from '@/components/faq/FaqAccordion';

interface FaqSectionProps {
  items?: FaqItem[];
  heading?: string;
  description?: string;
  id?: string;
}

export function FaqSection({
  items = defaultFaqs,
  heading = 'Pertanyaan yang sering diajukan',
  description = 'Jawaban ringkas dan jujur untuk pertanyaan umum seputar layanan dan batasan pengerjaan website kami.',
  id = 'faq',
}: FaqSectionProps) {
  return (
    <section id={id} aria-labelledby="heading-faq" className="py-16 sm:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <h2
              id="heading-faq"
              className="font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-4 text-lg text-muted max-w-[50ch]">
              {description}
            </p>
          </div>

          <div className="lg:col-span-7">
            <FaqAccordion items={items} />
          </div>
        </div>
      </Container>
    </section>
  );
}
