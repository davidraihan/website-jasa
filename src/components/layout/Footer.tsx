import Link from 'next/link';
import { siteConfig } from '@/config/site';

export async function Footer() {
  'use cache';
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-ink bg-ink text-paper on-ink">
      <div className="mx-auto w-full max-w-page px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand Info */}
          <div>
            <span className="font-display text-xl font-bold tracking-tight text-paper">
              {siteConfig.name}
            </span>
            <p className="mt-3 text-sm leading-6 text-paper/80">
              {siteConfig.tagline}
            </p>
            <p className="mt-2 text-xs leading-5 text-paper/60">
              {siteConfig.address}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="font-display text-base font-semibold text-paper">
              Halaman
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-paper/80 underline underline-offset-4 hover:text-paper"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/pesan"
                  className="text-paper/80 underline underline-offset-4 hover:text-paper"
                >
                  Pesan website
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="font-display text-base font-semibold text-paper">
              Kontak
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-paper/80">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="underline underline-offset-4 hover:text-paper"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="text-paper/60">
                {siteConfig.hours}
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-paper/10 pt-8 text-center text-xs text-paper/60 sm:flex sm:justify-between sm:text-left">
          <p>© {currentYear} {siteConfig.legalName}. Hak cipta dilindungi.</p>
          <p className="mt-2 sm:mt-0">Dibuat dengan Next.js &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
