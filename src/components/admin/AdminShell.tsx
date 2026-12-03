'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ExternalLink,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  PanelLeftClose,
  ShoppingBag,
  Tag,
  X,
} from 'lucide-react';
import { cn } from '@/lib/cn';

const navLinks = [
  { href: '/admin', label: 'Ringkasan', icon: LayoutDashboard },
  { href: '/admin/pesanan', label: 'Pesanan', icon: ShoppingBag },
  { href: '/admin/paket', label: 'Paket & Harga', icon: Package },
  { href: '/admin/promo', label: 'Promo', icon: Tag },
  { href: '/admin/konten', label: 'Konten', icon: FileText },
];

interface AdminShellProps {
  adminEmail: string;
  children: ReactNode;
}

export function AdminShell({ adminEmail, children }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch('/api/admin/auth/logout', { method: 'POST' });
      router.push('/admin/masuk');
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-paper text-ink">
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-ink/40 lg:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          'flex flex-col border-r border-line bg-white transition-all duration-200 max-lg:fixed max-lg:inset-y-0 max-lg:left-0 max-lg:z-50 lg:sticky lg:top-0 lg:z-30 lg:h-screen lg:shrink-0',
          collapsed ? 'lg:w-20' : 'lg:w-64',
          mobileOpen ? 'w-64 translate-x-0' : '-translate-x-full lg:translate-x-0',
        )}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-4">
          <Link href="/admin" className="flex items-center gap-2 overflow-hidden">
            <span className="font-display text-xl font-bold lowercase tracking-tight text-ink">
              {collapsed ? 'nw' : 'nextweb'}
            </span>
            {!collapsed && (
              <span className="rounded bg-blueprint-50 px-2 py-0.5 text-xs font-semibold text-blueprint">
                admin
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Tutup navigasi"
            className="inline-flex h-9 w-9 items-center justify-center rounded-control text-muted hover:bg-mist lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Navigasi admin" className="flex-1 space-y-1 overflow-y-auto p-3">
          {!collapsed && (
            <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-muted">
              Menu
            </p>
          )}
          {navLinks.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                title={collapsed ? item.label : undefined}
                className={cn(
                  'flex min-h-11 items-center gap-3 rounded-control px-3 text-sm font-medium transition-colors',
                  active
                    ? 'bg-blueprint-50 font-semibold text-blueprint'
                    : 'text-muted hover:bg-mist/60 hover:text-ink',
                  collapsed && 'lg:justify-center lg:px-0',
                )}
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="shrink-0 border-t border-line p-3">
          <Link
            href="/"
            title={collapsed ? 'Lihat website' : undefined}
            className={cn(
              'flex min-h-11 items-center gap-3 rounded-control px-3 text-sm font-medium text-muted transition-colors hover:bg-mist/60 hover:text-ink',
              collapsed && 'lg:justify-center lg:px-0',
            )}
          >
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            {!collapsed && <span>Lihat website</span>}
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-line bg-white px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka sidebar"
              className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-line text-ink hover:bg-mist lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              aria-label={collapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
              className="hidden h-10 w-10 items-center justify-center rounded-control border border-line text-ink hover:bg-mist lg:inline-flex"
            >
              {collapsed ? <Menu className="h-5 w-5" /> : <PanelLeftClose className="h-5 w-5" />}
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-sm font-medium text-muted sm:inline">
              {adminEmail}
            </span>
            <button
              type="button"
              disabled={loggingOut}
              onClick={handleLogout}
              className="inline-flex min-h-10 items-center gap-2 rounded-control border border-line px-3 text-sm font-semibold text-ink transition-colors hover:bg-mist hover:text-danger disabled:opacity-60"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>{loggingOut ? 'Keluar…' : 'Keluar'}</span>
            </button>
          </div>
        </header>

        <div className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6">
          {children}
        </div>
      </div>
    </div>
  );
}
