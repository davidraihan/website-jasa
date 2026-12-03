import { Suspense } from 'react';
import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/config/site';
import { SkipLink } from '@/components/layout/SkipLink';
import { Navbar } from '@/components/layout/Navbar';
import { NavbarAuthSlot } from '@/components/layout/NavbarAuthSlot';
import { Footer } from '@/components/layout/Footer';
import { SiteShell } from '@/components/layout/SiteShell';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F4F7FB',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `Jasa Pembuatan Website Profesional | ${siteConfig.name}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: { type: 'website', locale: siteConfig.locale, siteName: siteConfig.name },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body>
        <SkipLink />
        <SiteShell
          navbar={
            <Navbar
              authSlot={
                <Suspense
                  fallback={
                    <Link
                      href="/masuk"
                      className="inline-flex min-h-10 items-center rounded-control px-3 text-sm font-semibold text-ink"
                    >
                      Masuk
                    </Link>
                  }
                >
                  <NavbarAuthSlot />
                </Suspense>
              }
            />
          }
          footer={<Footer />}
        >
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
