import { Check } from 'lucide-react';
import type { Service } from '@/types';

interface ServiceCardProps {
  service: Service;
  variant?: 'compact' | 'detailed';
}

export function ServiceCard({ service, variant = 'compact' }: ServiceCardProps) {
  return (
    <div className="rounded-panel border border-line bg-white p-6 transition-colors hover:border-blueprint/40">
      <h3 className="font-display text-xl font-semibold leading-snug text-ink">
        {service.title}
      </h3>
      <p className="mt-3 text-base leading-7 text-muted">
        {service.summary}
      </p>

      {variant === 'detailed' && (
        <div className="mt-6 border-t border-line/60 pt-5 space-y-4">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">
              Cocok untuk
            </h4>
            <p className="mt-1 text-sm leading-6 text-ink">
              {service.idealFor}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">
              Hasil yang Anda terima
            </h4>
            <ul className="mt-2 space-y-1.5 text-sm text-ink">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-blueprint" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
