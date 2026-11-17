import type { Testimonial } from '@/types';
import { Badge } from '@/components/ui/Badge';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <figure className="flex flex-col justify-between rounded-panel border border-line bg-white p-6 sm:p-8">
      <blockquote className="text-base leading-7 text-ink">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-6 flex items-center justify-between border-t border-line/60 pt-4">
        <div>
          <div className="font-semibold text-ink text-sm">
            {testimonial.name}
          </div>
          <div className="text-xs text-muted">
            {testimonial.role}
          </div>
        </div>
        {testimonial.isSample && (
          <Badge variant="sample">Contoh</Badge>
        )}
      </figcaption>
    </figure>
  );
}
