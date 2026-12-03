'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle } from 'lucide-react';
import {
  loginSchema,
  registerSchema,
  type LoginValues,
  type RegisterValues,
} from '@/lib/validations/auth';

interface AuthFormProps {
  nextPath: string;
}

type AuthMode = 'login' | 'register';

export function AuthForm({ nextPath }: AuthFormProps) {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>('login');
  const [serverError, setServerError] = useState<string | null>(null);

  const loginForm = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur',
    reValidateMode: 'onBlur',
    defaultValues: { email: '', password: '' },
  });

  const registerForm = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    mode: 'onBlur',
    reValidateMode: 'onBlur',
    defaultValues: { name: '', email: '', password: '' },
  });

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setServerError(null);
  };

  const handleLogin = async (values: LoginValues) => {
    setServerError(null);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const result = await res.json();
      if (!res.ok || !result.ok) {
        setServerError(result.message || 'Gagal masuk. Periksa kembali email dan kata sandi.');
        return;
      }
      router.push(nextPath);
      router.refresh();
    } catch {
      setServerError('Terjadi gangguan jaringan. Silakan coba lagi.');
    }
  };

  const handleRegister = async (values: RegisterValues) => {
    setServerError(null);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const result = await res.json();
      if (!res.ok || !result.ok) {
        setServerError(result.message || 'Gagal mendaftar. Silakan coba lagi.');
        return;
      }
      router.push(nextPath);
      router.refresh();
    } catch {
      setServerError('Terjadi gangguan jaringan. Silakan coba lagi.');
    }
  };

  const isSubmitting =
    mode === 'login' ? loginForm.formState.isSubmitting : registerForm.formState.isSubmitting;

  return (
    <div className="w-full max-w-[380px]">
      <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {mode === 'login' ? 'Selamat datang' : 'Buat akun'}
      </h1>
      <p className="mt-2 text-sm text-muted">
        {mode === 'login'
          ? 'Masuk untuk mengklaim voucher diskon paket website.'
          : 'Daftar dengan email untuk mengklaim voucher diskon.'}
      </p>

      {serverError && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-control border border-danger/40 bg-danger/10 p-4 text-sm text-danger"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p className="font-medium">{serverError}</p>
        </div>
      )}

      {mode === 'login' ? (
        <form noValidate onSubmit={loginForm.handleSubmit(handleLogin)} className="mt-8 space-y-5">
          <div>
            <label htmlFor="login-email" className="block text-sm font-medium text-ink">
              Email
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              aria-invalid={!!loginForm.formState.errors.email}
              aria-describedby={loginForm.formState.errors.email ? 'login-email-error' : undefined}
              className="mt-1.5 min-h-11 w-full rounded-control border border-muted/70 bg-white px-3.5 text-base text-ink transition-colors focus:border-blueprint focus:outline-none"
              {...loginForm.register('email')}
            />
            {loginForm.formState.errors.email && (
              <p id="login-email-error" className="mt-1 text-sm text-danger">
                {loginForm.formState.errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="login-password" className="block text-sm font-medium text-ink">
              Kata sandi
            </label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              aria-invalid={!!loginForm.formState.errors.password}
              aria-describedby={
                loginForm.formState.errors.password ? 'login-password-error' : undefined
              }
              className="mt-1.5 min-h-11 w-full rounded-control border border-muted/70 bg-white px-3.5 text-base text-ink transition-colors focus:border-blueprint focus:outline-none"
              {...loginForm.register('password')}
            />
            {loginForm.formState.errors.password && (
              <p id="login-password-error" className="mt-1 text-sm text-danger">
                {loginForm.formState.errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex min-h-11 w-full items-center justify-center rounded-control bg-signal px-6 font-semibold text-ink transition-colors hover:bg-signal-soft disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Memproses…' : 'Masuk'}
          </button>

          <p className="pt-2 text-center text-sm text-muted">
            Belum punya akun?{' '}
            <button
              type="button"
              onClick={() => switchMode('register')}
              className="font-semibold text-blueprint underline underline-offset-4 hover:text-ink"
            >
              Daftar
            </button>
          </p>
        </form>
      ) : (
        <form
          noValidate
          onSubmit={registerForm.handleSubmit(handleRegister)}
          className="mt-8 space-y-5"
        >
          <div>
            <label htmlFor="register-name" className="block text-sm font-medium text-ink">
              Nama lengkap
            </label>
            <input
              id="register-name"
              type="text"
              autoComplete="name"
              aria-invalid={!!registerForm.formState.errors.name}
              aria-describedby={registerForm.formState.errors.name ? 'register-name-error' : undefined}
              className="mt-1.5 min-h-11 w-full rounded-control border border-muted/70 bg-white px-3.5 text-base text-ink transition-colors focus:border-blueprint focus:outline-none"
              {...registerForm.register('name')}
            />
            {registerForm.formState.errors.name && (
              <p id="register-name-error" className="mt-1 text-sm text-danger">
                {registerForm.formState.errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="register-email" className="block text-sm font-medium text-ink">
              Email
            </label>
            <input
              id="register-email"
              type="email"
              autoComplete="email"
              aria-invalid={!!registerForm.formState.errors.email}
              aria-describedby={registerForm.formState.errors.email ? 'register-email-error' : undefined}
              className="mt-1.5 min-h-11 w-full rounded-control border border-muted/70 bg-white px-3.5 text-base text-ink transition-colors focus:border-blueprint focus:outline-none"
              {...registerForm.register('email')}
            />
            {registerForm.formState.errors.email && (
              <p id="register-email-error" className="mt-1 text-sm text-danger">
                {registerForm.formState.errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="register-password" className="block text-sm font-medium text-ink">
              Kata sandi
            </label>
            <input
              id="register-password"
              type="password"
              autoComplete="new-password"
              aria-invalid={!!registerForm.formState.errors.password}
              aria-describedby={
                registerForm.formState.errors.password
                  ? 'register-password-error'
                  : 'register-password-help'
              }
              className="mt-1.5 min-h-11 w-full rounded-control border border-muted/70 bg-white px-3.5 text-base text-ink transition-colors focus:border-blueprint focus:outline-none"
              {...registerForm.register('password')}
            />
            <p id="register-password-help" className="mt-1 text-xs text-muted">
              Minimal 8 karakter
            </p>
            {registerForm.formState.errors.password && (
              <p id="register-password-error" className="mt-1 text-sm text-danger">
                {registerForm.formState.errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex min-h-11 w-full items-center justify-center rounded-control bg-signal px-6 font-semibold text-ink transition-colors hover:bg-signal-soft disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Memproses…' : 'Buat akun'}
          </button>

          <p className="pt-2 text-center text-sm text-muted">
            Sudah punya akun?{' '}
            <button
              type="button"
              onClick={() => switchMode('login')}
              className="font-semibold text-blueprint underline underline-offset-4 hover:text-ink"
            >
              Masuk
            </button>
          </p>
        </form>
      )}
    </div>
  );
}
