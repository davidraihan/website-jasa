'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { AuthUser } from '@/lib/auth';

interface NavbarAuthActionsProps {
  user: AuthUser | null;
}

export function NavbarAuthActions({ user }: NavbarAuthActionsProps) {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  if (!user) {
    return (
      <Link
        href="/masuk"
        className="inline-flex min-h-10 items-center rounded-control px-3 text-sm font-semibold text-ink transition-colors hover:bg-mist hover:text-blueprint"
      >
        Masuk
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Link
        href="/pesanan-saya"
        className="inline-flex min-h-10 items-center rounded-control px-2.5 text-sm font-medium text-ink transition-colors hover:bg-mist hover:text-blueprint"
      >
        Pesanan
      </Link>
      <span
        title={user.email}
        className="hidden max-w-[14ch] truncate text-xs font-medium text-muted lg:inline"
      >
        {user.email}
      </span>
      <button
        type="button"
        disabled={loggingOut}
        onClick={handleLogout}
        className="inline-flex min-h-10 items-center rounded-control px-2.5 text-sm font-semibold text-ink transition-colors hover:bg-mist hover:text-danger disabled:opacity-60"
      >
        {loggingOut ? 'Keluar…' : 'Keluar'}
      </button>
    </div>
  );
}
