import { connection } from 'next/server';
import type { PricingPackage } from '@/types';
import { getCurrentAuth } from '@/lib/auth';
import { PricingWithDiscount } from '@/components/pricing/PricingWithDiscount';

interface PricingSectionContentProps {
  packages: PricingPackage[];
  promoEnabled: boolean;
  promoDurationDays: number;
  variant: 'summary' | 'full';
  nextPath: string;
}

export async function PricingSectionContent({
  packages,
  promoEnabled,
  promoDurationDays,
  variant,
  nextPath,
}: PricingSectionContentProps) {
  await connection();
  const auth = await getCurrentAuth();
  return (
    <PricingWithDiscount
      initialAuth={auth}
      packages={packages}
      promoEnabled={promoEnabled}
      promoDurationDays={promoDurationDays}
      variant={variant}
      nextPath={nextPath}
    />
  );
}
