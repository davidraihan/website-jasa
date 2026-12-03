import { Suspense } from 'react';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import { createPageMetadata } from '@/lib/seo';
import { getCurrentAuth } from '@/lib/auth';
import { isClaimActive } from '@/lib/discounts';
import { getAddOns, getPackages, getPromoSettings } from '@/lib/store-data';
import type { PackageId } from '@/types';
import { PageHeader } from '@/components/ui/PageHeader';
import { Container } from '@/components/ui/Container';
import { OrderForm } from '@/components/order/OrderForm';

export const metadata: Metadata = createPageMetadata({
  title: 'Pesan Website',
  description: 'Formulir pemesanan paket pembuatan website langsung melalui sistem kami.',
  path: '/pesan',
});

function parsePackageId(raw?: string | string[]): PackageId {
  const val = Array.isArray(raw) ? raw[0] : raw;
  if (val === 'basic' || val === 'business' || val === 'premium') return val;
  return 'business';
}

async function OrderFormGate({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection();
  const [params, packages, addons, promo, auth] = await Promise.all([
    searchParams,
    getPackages(),
    getAddOns(),
    getPromoSettings(),
    getCurrentAuth(),
  ]);

  const initialPackageId = parsePackageId(params.paket);
  const activeVoucherCode =
    promo.enabled && auth?.claim && isClaimActive(auth.claim) ? auth.claim.code : undefined;

  return (
    <OrderForm
      packages={packages}
      addons={addons}
      initialPackageId={initialPackageId}
      initialName={auth?.user.name ?? ''}
      initialEmail={auth?.user.email ?? ''}
      activeVoucherCode={activeVoucherCode}
      promoEnabled={promo.enabled}
      isLoggedIn={Boolean(auth?.user)}
    />
  );
}

export default async function PesanPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [packages, addons] = await Promise.all([getPackages(), getAddOns()]);

  return (
    <>
      <PageHeader
        title="Pesan Website"
        description="Pilih paket dan ceritakan kebutuhan Anda. Pesanan langsung masuk ke dashboard tim kami."
      />

      <section className="py-12 sm:py-20">
        <Container>
          <Suspense fallback={<OrderForm packages={packages} addons={addons} />}>
            <OrderFormGate searchParams={searchParams} />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
