'use client';

import { useState, useEffect, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/cn';

interface NavbarProps {
  authSlot: ReactNode;
}

export function Navbar({ authSlot }: NavbarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
  }

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-line bg-paper">
      <div className="mx-auto flex h-full w-full max-w-page items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-display text-2xl font-bold lowercase tracking-tight text-ink transition-colors hover:text-blueprint"
        >
          {siteConfig.name.toLowerCase()}
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {siteConfig.navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'rounded-control px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-mist font-semibold text-ink'
                    : 'text-muted hover:bg-mist/50 hover:text-ink',
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {authSlot}
          <Link
            href="/pesan"
            className="inline-flex min-h-10 items-center justify-center rounded-control bg-signal px-4 text-sm font-semibold text-ink transition-colors hover:bg-signal-soft"
          >
            Pesan website
          </Link>
        </div>

        <div className="flex items-center md:hidden">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-control border border-line text-ink hover:bg-mist"
          >
            {isOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav
          id="mobile-menu"
          aria-label="Navigasi mobile"
          className="border-b border-line bg-paper px-4 pt-2 pb-6 shadow-lg md:hidden"
        >
          <div className="flex flex-col gap-1">
            {siteConfig.navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'flex min-h-11 items-center rounded-control px-3 py-2 text-base font-medium transition-colors',
                    isActive
                      ? 'bg-mist font-semibold text-ink'
                      : 'text-muted hover:bg-mist/50 hover:text-ink',
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="mt-3 flex flex-col gap-2 border-t border-line pt-3">
              <div onClick={() => setIsOpen(false)} className="flex items-center justify-between">
                {authSlot}
              </div>
              <Link
                href="/pesan"
                onClick={() => setIsOpen(false)}
                className="flex min-h-11 w-full items-center justify-center rounded-control bg-signal px-4 text-sm font-semibold text-ink transition-colors hover:bg-signal-soft"
              >
                Pesan website
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
