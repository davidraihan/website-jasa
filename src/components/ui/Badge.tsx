import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'featured' | 'sample';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    default: 'bg-mist text-ink',
    featured: 'bg-signal text-ink font-semibold',
    sample: 'border border-line bg-mist/60 text-muted text-xs',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-sm font-medium',
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
