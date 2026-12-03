'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { PricingPackage } from '@/types';
import type { AuthSession } from '@/lib/auth';
import {
  getDiscountedPrice,
  getPackageDiscount,
  isClaimActive,
  type DiscountClaimView,
} from '@/lib/discounts';
import { PricingCard } from '@/components/cards/PricingCard';
import { DiscountBanner } from '@/components/pricing/DiscountBanner';

interface PricingWithDiscountProps {
  initialAuth: AuthSession | null;
  packages: PricingPackage[];
  promoEnabled: boolean;
  promoDurationDays: number;
  variant: 'summary' | 'full';
  nextPath: string;
}

export function PricingWithDiscount({
  initialAuth,
  packages,
  promoEnabled,
  promoDurationDays,
  variant,
  nextPath,
}: PricingWithDiscountProps) {
  const router = useRouter();
  const [claim, setClaim] = useState<DiscountClaimView | null>(initialAuth?.claim ?? null);

  const user = initialAuth?.user ?? null;
  const activeClaim = user && promoEnabled && isClaimActive(claim) ? claim : null;

  const handleClaimed = (nextClaim: DiscountClaimView) => {
    setClaim(nextClaim);
    router.refresh();
  };

  return (
    <>
      <DiscountBanner
        user={user}
        claim={claim}
        packages={packages}
        promoEnabled={promoEnabled}
        promoDurationDays={promoDurationDays}
        nextPath={nextPath}
        onClaimed={handleClaimed}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {packages.map((pkg) => {
          const amount = getPackageDiscount(pkg.id, pkg.discountAmount);
          return (
            <PricingCard
              key={pkg.id}
              pkg={pkg}
              variant={variant}
              discount={
                activeClaim && user
                  ? {
                      code: activeClaim.code,
                      amount,
                      discountedPrice: getDiscountedPrice(pkg.id, pkg.price, amount),
                    }
                  : undefined
              }
            />
          );
        })}
      </div>
    </>
  );
}
