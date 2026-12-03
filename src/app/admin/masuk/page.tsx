'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertCircle } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const result = await res.json();
      if (!res.ok || !result.ok) {
        setError(result.message || 'Login admin gagal.');
        return;
      }
      router.push('/admin');
      router.refresh();
    } catch {
      setError('Terjadi gangguan jaringan. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-4 py-12">
      <div className="w-full max-w-[420px]">
        <div className="mb-6 flex items-center justify-between">
          <Link href="/" className="font-display text-2xl font-bold lowercase tracking-tight text-ink">
            nextweb
          </Link>
          <span className="rounded bg-blueprint-50 px-2.5 py-1 text-xs font-semibold text-blueprint">
            Admin Panel
          </span>
        </div>

        <div className="rounded-panel border border-line bg-white p-6 sm:p-8">
          <h1 className="font-display text-2xl font-bold text-ink">Masuk Admin</h1>
          <p className="mt-1 text-sm text-muted">
            Gunakan kredensial admin untuk mengelola pesanan, harga, dan konten.
          </p>

          {error && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-control border border-danger/40 bg-danger/10 p-3.5 text-sm text-danger"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label htmlFor="admin-email" className="block text-sm font-semibold text-ink">
                Email admin
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-control border border-muted/70 bg-white px-3.5 text-base text-ink focus:border-blueprint focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-sm font-semibold text-ink">
                Kata sandi
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-control border border-muted/70 bg-white px-3.5 text-base text-ink focus:border-blueprint focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex min-h-11 w-full items-center justify-center rounded-control bg-signal px-6 font-semibold text-ink transition-colors hover:bg-signal-soft disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Memverifikasi…' : 'Masuk ke Dashboard'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
