'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

interface SiteShellProps {
  navbar: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}

export function SiteShell({ navbar, footer, children }: SiteShellProps) {
  const pathname = usePathname();
  if (pathname === '/masuk' || pathname.startsWith('/admin')) {
    return (
      <main id="konten-utama" tabIndex={-1}>
        {children}
      </main>
    );
  }

  return (
    <>
      {navbar}
      <main id="konten-utama" tabIndex={-1}>
        {children}
      </main>
      {footer}
    </>
  );
}
