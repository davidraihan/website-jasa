'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { cn } from '@/lib/cn';

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [authModal, setAuthModal] = useState<'login' | 'register' | null>(null);
  const [authSuccess, setAuthSuccess] = useState<string | null>(null);

  // Close mobile menu on route change
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
  }

  // Close modals on Esc key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setAuthModal(null);
        setAuthSuccess(null);
      }
    };
    if (isOpen || authModal) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, authModal]);

  const handleLoginSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAuthSuccess('Berhasil masuk ke akun Anda.');
    setTimeout(() => {
      setAuthModal(null);
      setAuthSuccess(null);
    }, 1500);
  };

  const handleRegisterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAuthSuccess('Pendaftaran berhasil! Promo aktif untuk akun Anda.');
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-16 border-b border-line bg-paper">
        <div className="mx-auto flex h-full w-full max-w-page items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo as lowercase bold text */}
          <Link
            href="/"
            className="font-display text-2xl font-bold lowercase tracking-tight text-ink transition-colors hover:text-blueprint"
          >
            {siteConfig.name.toLowerCase()}
          </Link>

          {/* Desktop Navigation */}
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

          {/* Desktop Auth & Promo Actions */}
          <div className="hidden items-center gap-2 md:flex">
            <Link
              href="/paket-harga"
              className="inline-flex items-center gap-1.5 rounded-full border border-blueprint/30 bg-blueprint-50 px-3 py-1 text-xs font-semibold text-blueprint transition-colors hover:bg-blueprint/15"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-signal" />
              <span>Promo</span>
            </Link>

            <button
              type="button"
              onClick={() => {
                setAuthSuccess(null);
                setAuthModal('login');
              }}
              className="rounded-control px-3 py-2 text-sm font-semibold text-ink transition-colors hover:bg-mist hover:text-blueprint"
            >
              Masuk
            </button>

            <button
              type="button"
              onClick={() => {
                setAuthSuccess(null);
                setAuthModal('register');
              }}
              className="inline-flex min-h-10 items-center justify-center rounded-control bg-signal px-4 text-sm font-semibold text-ink transition-colors hover:bg-signal-soft"
            >
              Daftar
            </button>
          </div>

          {/* Mobile Hamburger Button */}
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

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <nav
            id="mobile-menu"
            aria-label="Navigasi mobile"
            className="border-b border-line bg-paper px-4 pt-2 pb-6 md:hidden shadow-lg"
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

              {/* Mobile Auth & Promo section */}
              <div className="mt-4 pt-4 border-t border-line space-y-3">
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted">Akses Akun & Promo</span>
                  <Link
                    href="/paket-harga"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-blueprint/30 bg-blueprint-50 px-2.5 py-0.5 text-xs font-semibold text-blueprint"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                    <span>Lihat Promo</span>
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      setAuthSuccess(null);
                      setAuthModal('login');
                    }}
                    className="flex min-h-11 items-center justify-center rounded-control border border-line bg-white text-sm font-semibold text-ink hover:bg-mist"
                  >
                    Masuk
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      setAuthSuccess(null);
                      setAuthModal('register');
                    }}
                    className="flex min-h-11 items-center justify-center rounded-control bg-signal text-sm font-semibold text-ink hover:bg-signal-soft"
                  >
                    Daftar
                  </button>
                </div>
              </div>
            </div>
          </nav>
        )}
      </header>

      {/* Login & Register Modal Dialog */}
      {authModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-md rounded-panel border border-line bg-white p-6 shadow-xl sm:p-8">
            <button
              type="button"
              onClick={() => {
                setAuthModal(null);
                setAuthSuccess(null);
              }}
              aria-label="Tutup dialog"
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-control text-muted hover:bg-mist hover:text-ink"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Modal Heading */}
            <div className="mb-6">
              <h2 id="auth-modal-title" className="font-display text-2xl font-bold text-ink">
                {authModal === 'login' ? 'Masuk ke Akun' : 'Daftar & Klaim Promo'}
              </h2>
              <p className="mt-1.5 text-sm text-muted">
                {authModal === 'login'
                  ? 'Masuk untuk memantau status pesanan website Anda.'
                  : 'Daftar sekarang untuk mendapatkan diskon promo pembuatan website.'}
              </p>
            </div>

            {authSuccess ? (
              <div className="space-y-4">
                <div className="flex items-start gap-3 rounded-control border border-success/30 bg-success/10 p-4 text-success">
                  <CheckCircle2 className="h-6 w-6 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm font-semibold">{authSuccess}</p>
                </div>
                {authModal === 'register' && (
                  <a
                    href={buildWhatsAppUrl('Halo, saya sudah mendaftar di website dan ingin mengklaim voucher promo.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 w-full items-center justify-center rounded-control bg-signal px-4 text-sm font-semibold text-ink hover:bg-signal-soft"
                  >
                    Klaim Voucher di WhatsApp
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setAuthModal(null);
                    setAuthSuccess(null);
                  }}
                  className="w-full text-center text-xs font-semibold text-muted underline hover:text-ink"
                >
                  Tutup
                </button>
              </div>
            ) : authModal === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label htmlFor="login-email" className="block text-sm font-semibold text-ink">
                    Email
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    required
                    autoComplete="email"
                    className="mt-1.5 min-h-11 w-full rounded-control border border-muted bg-white px-3 text-base text-ink focus:border-blueprint focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="login-password" className="block text-sm font-semibold text-ink">
                    Kata sandi
                  </label>
                  <input
                    id="login-password"
                    type="password"
                    required
                    autoComplete="current-password"
                    className="mt-1.5 min-h-11 w-full rounded-control border border-muted bg-white px-3 text-base text-ink focus:border-blueprint focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 flex min-h-11 w-full items-center justify-center rounded-control bg-signal px-4 font-semibold text-ink transition-colors hover:bg-signal-soft"
                >
                  Masuk
                </button>

                <p className="pt-2 text-center text-xs text-muted">
                  Belum punya akun?{' '}
                  <button
                    type="button"
                    onClick={() => setAuthModal('register')}
                    className="font-semibold text-blueprint underline hover:text-ink"
                  >
                    Daftar & klaim promo
                  </button>
                </p>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div>
                  <label htmlFor="reg-name" className="block text-sm font-semibold text-ink">
                    Nama lengkap
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    required
                    autoComplete="name"
                    className="mt-1.5 min-h-11 w-full rounded-control border border-muted bg-white px-3 text-base text-ink focus:border-blueprint focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="reg-email" className="block text-sm font-semibold text-ink">
                    Email
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    required
                    autoComplete="email"
                    className="mt-1.5 min-h-11 w-full rounded-control border border-muted bg-white px-3 text-base text-ink focus:border-blueprint focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="reg-wa" className="block text-sm font-semibold text-ink">
                    Nomor WhatsApp
                  </label>
                  <input
                    id="reg-wa"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    className="mt-1.5 min-h-11 w-full rounded-control border border-muted bg-white px-3 text-base text-ink focus:border-blueprint focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="reg-promo" className="block text-sm font-semibold text-ink">
                    Paket promo yang diminati
                  </label>
                  <select
                    id="reg-promo"
                    className="mt-1.5 min-h-11 w-full rounded-control border border-muted bg-white px-3 text-base text-ink focus:border-blueprint focus:outline-none"
                  >
                    <option value="starter">Promo Paket Starter (Rp 199.000)</option>
                    <option value="kreator">Promo Paket Kreator & Olshop (Rp 449.000)</option>
                    <option value="pro">Promo Paket Organisasi & Pro (Rp 899.000)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="mt-2 flex min-h-11 w-full items-center justify-center rounded-control bg-signal px-4 font-semibold text-ink transition-colors hover:bg-signal-soft"
                >
                  Daftar & Klaim Promo
                </button>

                <p className="pt-2 text-center text-xs text-muted">
                  Sudah punya akun?{' '}
                  <button
                    type="button"
                    onClick={() => setAuthModal('login')}
                    className="font-semibold text-blueprint underline hover:text-ink"
                  >
                    Masuk
                  </button>
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
