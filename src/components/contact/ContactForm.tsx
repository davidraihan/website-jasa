'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import {
  contactSchema,
  needValues,
  packageValues,
  materialValues,
  needLabels,
  materialLabels,
  type ContactFormValues,
} from '@/lib/validations/contact';

export interface ContactFormProps {
  initialEmail?: string;
  initialName?: string;
  activeVoucherCode?: string;
}

const packageLabels: Record<(typeof packageValues)[number], string> = {
  'belum-tahu': 'Belum tahu, mohon disarankan',
  basic: 'Starter',
  business: 'Kreator & Olshop',
  premium: 'Organisasi & Pro',
};

export function ContactForm({
  initialEmail = '',
  initialName = '',
  activeVoucherCode,
}: ContactFormProps = {}) {
  const [isSuccess, setIsSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      nama: initialName,
      email: initialEmail,
      phone: '',
      jenisKebutuhan: 'company-profile',
      paket: 'belum-tahu',
      kesiapanMateri: 'sebagian',
      pesan: '',
      voucherCode: activeVoucherCode ?? '',
      website: '',
    },
  });

  useEffect(() => {
    if (isSuccess) {
      successHeadingRef.current?.focus();
    }
  }, [isSuccess]);

  const onSubmit = async (data: ContactFormValues) => {
    setServerError(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (!res.ok || !result.ok) {
        throw new Error(result.message || 'Gagal mengirim pesan.');
      }

      setSubmittedData(data);
      setIsSuccess(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Pesan belum terkirim. Silakan coba lagi.';
      setServerError(msg);
    }
  };

  if (isSuccess && submittedData) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-panel border-2 border-success bg-white p-6 sm:p-8"
      >
        <div className="flex items-center gap-3 text-success">
          <CheckCircle2 className="h-8 w-8 shrink-0" aria-hidden="true" />
          <h2
            ref={successHeadingRef}
            tabIndex={-1}
            className="font-display text-2xl font-bold text-ink focus:outline-none"
          >
            Terima kasih, {submittedData.nama}!
          </h2>
        </div>
        <p className="mt-4 text-base leading-7 text-muted">
          Konsultasi Anda telah tersimpan ke dashboard tim kami. Kami akan merespons ke {submittedData.email} pada jam kerja.
        </p>

        <div className="mt-8 border-t border-line/60 pt-6 flex flex-wrap gap-3">
          <Link
            href="/pesan"
            className="inline-flex min-h-11 items-center justify-center rounded-control bg-signal px-5 font-semibold text-ink transition-colors hover:bg-signal-soft"
          >
            Lanjut pesan paket
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-control border border-line px-5 text-sm font-semibold text-ink transition-colors hover:bg-mist"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-panel border border-line bg-white p-6 sm:p-8 space-y-6"
    >
      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-control border border-danger/40 bg-danger/10 p-4 text-danger text-sm"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p className="font-semibold">{serverError}</p>
        </div>
      )}

      <input type="hidden" {...register('voucherCode')} />
      {activeVoucherCode && (
        <div className="rounded-control border border-success/40 bg-success/5 px-4 py-3 text-sm text-ink">
          Voucher diskon <code className="font-mono font-bold">{activeVoucherCode}</code> aktif dan disertakan pada formulir ini.
        </div>
      )}

      <div className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="hp-website">Website URL (leave blank)</label>
        <input
          id="hp-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('website')}
        />
      </div>

      <div>
        <label htmlFor="nama" className="block text-sm font-semibold text-ink">
          Nama lengkap <span className="text-danger">*</span>
        </label>
        <input
          id="nama"
          type="text"
          autoComplete="name"
          aria-invalid={!!errors.nama}
          aria-describedby={errors.nama ? 'nama-error' : undefined}
          className="mt-2 min-h-11 w-full rounded-control border border-muted bg-white px-3 text-base text-ink focus:border-blueprint focus:outline-none"
          {...register('nama')}
        />
        {errors.nama && (
          <p id="nama-error" className="mt-1 text-sm text-danger">
            {errors.nama.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-ink">
            Email <span className="text-danger">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className="mt-2 min-h-11 w-full rounded-control border border-muted bg-white px-3 text-base text-ink focus:border-blueprint focus:outline-none"
            {...register('email')}
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-sm text-danger">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-ink">
            Nomor HP <span className="text-danger">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            className="mt-2 min-h-11 w-full rounded-control border border-muted bg-white px-3 text-base text-ink focus:border-blueprint focus:outline-none"
            {...register('phone')}
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1 text-sm text-danger">
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="jenisKebutuhan" className="block text-sm font-semibold text-ink">
            Jenis kebutuhan website
          </label>
          <select
            id="jenisKebutuhan"
            className="mt-2 min-h-11 w-full rounded-control border border-muted bg-white px-3 text-base text-ink focus:border-blueprint focus:outline-none"
            {...register('jenisKebutuhan')}
          >
            {needValues.map((val) => (
              <option key={val} value={val}>
                {needLabels[val]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="paket" className="block text-sm font-semibold text-ink">
            Pilihan paket
          </label>
          <select
            id="paket"
            className="mt-2 min-h-11 w-full rounded-control border border-muted bg-white px-3 text-base text-ink focus:border-blueprint focus:outline-none"
            {...register('paket')}
          >
            {packageValues.map((val) => (
              <option key={val} value={val}>
                {packageLabels[val]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <fieldset>
        <legend className="text-sm font-semibold text-ink">
          Kesiapan materi website Anda
        </legend>
        <div className="mt-3 space-y-2">
          {materialValues.map((val) => (
            <label
              key={val}
              className="flex items-center gap-3 text-sm text-ink cursor-pointer"
            >
              <input
                type="radio"
                value={val}
                className="h-4 w-4 text-blueprint focus:ring-blueprint"
                {...register('kesiapanMateri')}
              />
              <span>{materialLabels[val]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="pesan" className="block text-sm font-semibold text-ink">
          Ceritakan kebutuhan Anda <span className="text-danger">*</span>
        </label>
        <textarea
          id="pesan"
          rows={4}
          aria-invalid={!!errors.pesan}
          aria-describedby={errors.pesan ? 'pesan-error' : undefined}
          className="mt-2 w-full rounded-control border border-muted bg-white p-3 text-base text-ink focus:border-blueprint focus:outline-none"
          {...register('pesan')}
        />
        {errors.pesan && (
          <p id="pesan-error" className="mt-1 text-sm text-danger">
            {errors.pesan.message}
          </p>
        )}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex min-h-11 w-full items-center justify-center rounded-control bg-signal px-6 font-semibold text-ink transition-colors hover:bg-signal-soft disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Mengirim…' : 'Kirim formulir konsultasi'}
        </button>
      </div>
    </form>
  );
}
