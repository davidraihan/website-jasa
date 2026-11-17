import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '@/types';

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div className="divide-y divide-line border-t border-b border-line">
      {items.map((faq) => (
        <details
          key={faq.id}
          className="group"
        >
          <summary className="flex min-h-11 cursor-pointer items-center justify-between py-4 text-left font-semibold text-ink select-none transition-colors hover:text-blueprint list-none [&::-webkit-details-marker]:hidden">
            <span className="text-base sm:text-lg">{faq.question}</span>
            <ChevronDown
              className="h-5 w-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="pb-5 pt-1 text-base leading-7 text-muted">
            <p>{faq.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
