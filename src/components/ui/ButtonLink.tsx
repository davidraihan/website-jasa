import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type ButtonLinkProps = {
  href: string;
  variant?: 'primary' | 'secondary' | 'onDark';
  size?: 'md' | 'lg';
  external?: boolean;
  className?: string;
  children: ReactNode;
};

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-control font-semibold transition-colors';
const variants = {
  primary: 'bg-signal text-ink hover:bg-signal-soft',
  secondary: 'border-2 border-ink text-ink hover:bg-ink hover:text-paper',
  onDark: 'border-2 border-paper text-paper hover:bg-paper hover:text-ink',
} as const;
const sizes = { md: 'px-5 text-base', lg: 'px-6 py-3 text-lg' } as const;

export function ButtonLink({ href, variant = 'primary', size = 'md', external, className, children }: ButtonLinkProps) {
  const classes = cn(base, variants[variant], sizes[size], className);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
