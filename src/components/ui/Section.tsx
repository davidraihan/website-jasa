import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface SectionProps {
  id: string;
  headingId: string;
  tone?: 'plain' | 'mist' | 'ink';
  className?: string;
  children: ReactNode;
}

export function Section({ id, headingId, tone = 'plain', className, children }: SectionProps) {
  const tones = {
    plain: '',
    mist: 'bg-mist/40 border-y border-line',
    ink: 'bg-ink text-paper on-ink',
  };

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn('py-16 sm:py-24', tones[tone], className)}
    >
      {children}
    </section>
  );
}
