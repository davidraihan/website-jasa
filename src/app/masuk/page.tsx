import { Suspense } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import { getCurrentAuth } from '@/lib/auth';
import { sanitizeNextPath } from '@/lib/security';
import { AuthForm } from '@/components/auth/AuthForm';

export const metadata: Metadata = createPageMetadata({
  title: 'Masuk Akun',
  description: 'Masuk atau buat akun email untuk mengklaim voucher diskon pembuatan website.',
  path: '/masuk',
});

async function MasukGate({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection();
  const params = await searchParams;
  const nextPath = sanitizeNextPath(params.next);
  const auth = await getCurrentAuth();
  if (auth) {
    redirect(nextPath);
  }
  return <AuthForm nextPath={nextPath} />;
}

export default function MasukPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <div className="flex min-h-screen w-full bg-white">
      {/* Left Side: Brand Logo + Auth Form */}
      <div className="flex w-full flex-col lg:w-1/2">
        <div className="px-6 pt-6 sm:px-10 sm:pt-8">
          <Link
            href="/"
            className="inline-block font-display text-2xl font-bold lowercase tracking-tight text-ink transition-colors hover:text-blueprint"
          >
            {siteConfig.name.toLowerCase()}
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center px-6 py-10 sm:px-12">
          <Suspense fallback={<AuthForm nextPath="/paket-harga" />}>
            <MasukGate searchParams={searchParams} />
          </Suspense>
        </div>
      </div>

      {/* Right Side: Full-Height Visual Panel */}
      <div className="relative hidden lg:block lg:w-1/2 bg-blueprint overflow-hidden">
        <Image
          src="/images/auth-illustration.jpg"
          alt=""
          fill
          priority
          sizes="50vw"
          className="object-cover object-center"
        />
      </div>
    </div>
  );
}
