'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import type { AddOn, PackageId, PricingPackage } from '@/types';
import { formatRupiah } from '@/lib/format';
import { getDiscountedPrice, getPackageDiscount } from '@/lib/discounts';
import { orderSchema, type OrderFormValues } from '@/lib/validations/order';
import { cn } from '@/lib/cn';

interface OrderFormProps {
  packages: PricingPackage[];
  addons: AddOn[];
  initialPackageId?: PackageId;
  initialName?: string;
  initialEmail?: string;
  activeVoucherCode?: string;
  promoEnabled?: boolean;
  isLoggedIn?: boolean;
}

interface CreatedOrder {
  id: string;
  orderCode: string;
  packageName: string;
  basePrice: number;
  discountAmount: number;
  finalPrice: number;
  voucherCode: string | null;
}

export function OrderForm({
  packages,
  addons,
  initialPackageId = 'business',
  initialName = '',
  initialEmail = '',
  activeVoucherCode,
  promoEnabled = true,
  isLoggedIn = false,
}: OrderFormProps) {
  const [createdOrder, setCreatedOrder] = useState<CreatedOrder | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    mode: 'onBlur',
    reValidateMode: 'onBlur',
    defaultValues: {
      customerName: initialName,
      customerEmail: initialEmail,
      customerPhone: '',
      packageId: initialPackageId,
      addons: [],
      notes: '',
      voucherCode: activeVoucherCode ?? '',
      website: '',
    },
  });

  const selectedPackageId = useWatch({ control, name: 'packageId' });
  const selectedAddons = useWatch({ control, name: 'addons' }) ?? [];

  useEffect(() => {
    if (createdOrder) {
      successRef.current?.focus();
    }
  }, [createdOrder]);

  const activePkg = packages.find((p) => p.id === selectedPackageId) ?? packages[0];
  const canApplyDiscount = Boolean(activeVoucherCode && promoEnabled);
  const discountAmount =
    canApplyDiscount && activePkg
      ? getPackageDiscount(activePkg.id, activePkg.discountAmount)
      : 0;
  const finalPrice = activePkg
    ? getDiscountedPrice(activePkg.id, activePkg.price, discountAmount)
    : 0;

  const toggleAddon = (label: string) => {
    const exists = selectedAddons.includes(label);
    const next = exists
      ? selectedAddons.filter((item) => item !== label)
      : [...selectedAddons, label];
    setValue('addons', next, { shouldDirty: true });
  };

  const onSubmit = async (data: OrderFormValues) => {
    setServerError(null);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok || !result.ok) {
        throw new Error(result.message || 'Gagal mengirim pesanan.');
      }
      setCreatedOrder(result.order);
    } catch (err: unknown) {
      setServerError(err instanceof Error ? err.message : 'Gagal mengirim pesanan. Silakan coba lagi.');
    }
  };

  if (createdOrder) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-panel border-2 border-success bg-white p-6 sm:p-8 max-w-2xl"
      >
        <div className="flex items-center gap-3 text-success">
          <CheckCircle2 className="h-8 w-8 shrink-0" aria-hidden="true" />
          <h2
            ref={successRef}
            tabIndex={-1}
            className="font-display text-2xl font-bold text-ink focus:outline-none"
          >
            Pesanan {createdOrder.orderCode} diterima
          </h2>
        </div>

        <p className="mt-4 text-base leading-7 text-muted">
          Tim kami telah mencatat pesanan paket <strong className="text-ink">{createdOrder.packageName}</strong> ke sistem dashboard. Kami akan meninjau brief dan menghubungi Anda lewat email atau telepon pada jam kerja.
        </p>

        <dl className="mt-6 space-y-2 rounded-control border border-line bg-mist/30 p-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">Nomor pesanan</dt>
            <dd className="font-mono font-bold text-ink">{createdOrder.orderCode}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Harga paket</dt>
            <dd className="tabular-nums text-ink">{formatRupiah(createdOrder.basePrice)}</dd>
          </div>
          {createdOrder.discountAmount > 0 && (
            <div className="flex justify-between text-success">
              <dt>Diskon ({createdOrder.voucherCode})</dt>
              <dd className="tabular-nums">-{formatRupiah(createdOrder.discountAmount)}</dd>
            </div>
          )}
          <div className="flex justify-between border-t border-line pt-2 font-bold text-ink">
            <dt>Estimasi total paket</dt>
            <dd className="tabular-nums">{formatRupiah(createdOrder.finalPrice)}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          {isLoggedIn ? (
            <Link
              href="/pesanan-saya"
              className="inline-flex min-h-11 items-center justify-center rounded-control bg-signal px-5 text-sm font-semibold text-ink transition-colors hover:bg-signal-soft"
            >
              Pantau status pesanan
            </Link>
          ) : (
            <Link
              href="/masuk?next=/pesanan-saya"
              className="inline-flex min-h-11 items-center justify-center rounded-control bg-signal px-5 text-sm font-semibold text-ink transition-colors hover:bg-signal-soft"
            >
              Masuk untuk pantau pesanan
            </Link>
          )}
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
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="lg:col-span-7 rounded-panel border border-line bg-white p-6 sm:p-8 space-y-6"
      >
        <input type="hidden" {...register('voucherCode')} />

        {serverError && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-control border border-danger/40 bg-danger/10 p-4 text-sm text-danger"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p className="font-medium">{serverError}</p>
          </div>
        )}

        <div className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
          <label htmlFor="order-hp-website">Website</label>
          <input id="order-hp-website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
        </div>

        <div>
          <label htmlFor="order-package" className="block text-sm font-semibold text-ink">
            Pilih paket website
          </label>
          <select
            id="order-package"
            className="mt-2 min-h-11 w-full rounded-control border border-muted bg-white px-3 text-base text-ink focus:border-blueprint focus:outline-none"
            {...register('packageId')}
          >
            {packages.map((pkg) => (
              <option key={pkg.id} value={pkg.id}>
                {pkg.name} — {formatRupiah(pkg.price)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="order-name" className="block text-sm font-semibold text-ink">
            Nama lengkap
          </label>
          <input
            id="order-name"
            type="text"
            autoComplete="name"
            aria-invalid={!!errors.customerName}
            aria-describedby={errors.customerName ? 'order-name-error' : undefined}
            className="mt-2 min-h-11 w-full rounded-control border border-muted bg-white px-3 text-base text-ink focus:border-blueprint focus:outline-none"
            {...register('customerName')}
          />
          {errors.customerName && (
            <p id="order-name-error" className="mt-1 text-sm text-danger">
              {errors.customerName.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="order-email" className="block text-sm font-semibold text-ink">
              Email
            </label>
            <input
              id="order-email"
              type="email"
              autoComplete="email"
              aria-invalid={!!errors.customerEmail}
              aria-describedby={errors.customerEmail ? 'order-email-error' : undefined}
              className="mt-2 min-h-11 w-full rounded-control border border-muted bg-white px-3 text-base text-ink focus:border-blueprint focus:outline-none"
              {...register('customerEmail')}
            />
            {errors.customerEmail && (
              <p id="order-email-error" className="mt-1 text-sm text-danger">
                {errors.customerEmail.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="order-phone" className="block text-sm font-semibold text-ink">
              Nomor HP aktif
            </label>
            <input
              id="order-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              aria-invalid={!!errors.customerPhone}
              aria-describedby={errors.customerPhone ? 'order-phone-error' : undefined}
              className="mt-2 min-h-11 w-full rounded-control border border-muted bg-white px-3 text-base text-ink focus:border-blueprint focus:outline-none"
              {...register('customerPhone')}
            />
            {errors.customerPhone && (
              <p id="order-phone-error" className="mt-1 text-sm text-danger">
                {errors.customerPhone.message}
              </p>
            )}
          </div>
        </div>

        {addons.length > 0 && (
          <fieldset>
            <legend className="text-sm font-semibold text-ink">
              Layanan tambahan (opsional)
            </legend>
            <div className="mt-3 space-y-2.5">
              {addons.map((addon) => {
                const checked = selectedAddons.includes(addon.label);
                return (
                  <label
                    key={addon.label}
                    className={cn(
                      'flex cursor-pointer items-start justify-between gap-3 rounded-control border p-3 text-sm transition-colors',
                      checked ? 'border-blueprint bg-blueprint-50/60' : 'border-line hover:bg-mist/30',
                    )}
                  >
                    <span className="flex items-start gap-2.5">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddon(addon.label)}
                        className="mt-0.5 h-4 w-4 rounded border-muted text-blueprint focus:ring-blueprint"
                      />
                      <span className="font-medium text-ink">{addon.label}</span>
                    </span>
                    <span className="shrink-0 text-xs font-semibold text-blueprint">
                      {addon.price}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        <div>
          <label htmlFor="order-notes" className="block text-sm font-semibold text-ink">
            Ringkasan kebutuhan website
          </label>
          <textarea
            id="order-notes"
            rows={4}
            aria-invalid={!!errors.notes}
            aria-describedby={errors.notes ? 'order-notes-error' : undefined}
            className="mt-2 w-full rounded-control border border-muted bg-white p-3 text-base text-ink focus:border-blueprint focus:outline-none"
            {...register('notes')}
          />
          {errors.notes && (
            <p id="order-notes-error" className="mt-1 text-sm text-danger">
              {errors.notes.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex min-h-11 w-full items-center justify-center rounded-control bg-signal px-6 font-semibold text-ink transition-colors hover:bg-signal-soft disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Mengirim pesanan…' : 'Kirim pesanan'}
        </button>
      </form>

      <aside className="lg:col-span-5 rounded-panel border border-line bg-white p-6 space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Ringkasan pesanan
          </p>
          {activePkg && (
            <>
              <h2 className="mt-1 font-display text-2xl font-bold text-ink">
                {activePkg.name}
              </h2>
              <p className="mt-1 text-sm text-muted">{activePkg.tagline}</p>
            </>
          )}
        </div>

        <dl className="space-y-3 border-t border-line pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">Harga dasar paket</dt>
            <dd className="font-medium tabular-nums text-ink">
              {activePkg ? formatRupiah(activePkg.price) : '-'}
            </dd>
          </div>

          {canApplyDiscount && activeVoucherCode && (
            <div className="flex justify-between text-success">
              <dt>Voucher ({activeVoucherCode})</dt>
              <dd className="font-semibold tabular-nums">-{formatRupiah(discountAmount)}</dd>
            </div>
          )}

          {selectedAddons.length > 0 && (
            <div className="flex justify-between">
              <dt className="text-muted">Add-on dipilih</dt>
              <dd className="font-medium text-ink">{selectedAddons.length} item</dd>
            </div>
          )}

          <div className="flex items-baseline justify-between border-t border-line pt-3">
            <dt className="font-semibold text-ink">Estimasi paket</dt>
            <dd className="font-display text-2xl font-bold tabular-nums text-ink">
              {formatRupiah(finalPrice)}
            </dd>
          </div>
        </dl>

        {!activeVoucherCode && promoEnabled && (
          <div className="rounded-control bg-mist/50 p-4 text-sm">
            <p className="font-medium text-ink">Punya akun email?</p>
            <p className="mt-1 text-xs text-muted">
              Masuk dan klaim voucher diskon terlebih dahulu di{' '}
              <Link href="/paket-harga" className="font-semibold text-blueprint underline">
                halaman paket harga
              </Link>{' '}
              untuk potongan hingga Rp 150.000.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
