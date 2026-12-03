import { randomBytes } from 'node:crypto';
import type { PackageId } from '@/types';

export const DEFAULT_DISCOUNT_DURATION_DAYS = 7;
export const DISCOUNT_DURATION_MS = DEFAULT_DISCOUNT_DURATION_DAYS * 24 * 60 * 60 * 1000;

export const DEFAULT_PACKAGE_DISCOUNTS: Record<PackageId, number> = {
  basic: 25_000,
  business: 75_000,
  premium: 150_000,
};

// Backwards-compatible alias for unit test & static helpers
export const PACKAGE_DISCOUNTS = DEFAULT_PACKAGE_DISCOUNTS;

export interface DiscountClaimView {
  code: string;
  claimedAt: number;
  expiresAt: number;
}

export function getPackageDiscount(
  packageId: PackageId,
  customAmount?: number,
): number {
  if (typeof customAmount === 'number' && customAmount >= 0) {
    return customAmount;
  }
  return DEFAULT_PACKAGE_DISCOUNTS[packageId];
}

export function getDiscountedPrice(
  packageId: PackageId,
  basePrice: number,
  customAmount?: number,
): number {
  return Math.max(0, basePrice - getPackageDiscount(packageId, customAmount));
}

export function isClaimActive(
  claim: Pick<DiscountClaimView, 'expiresAt'> | null | undefined,
  now = Date.now(),
): boolean {
  return Boolean(claim && claim.expiresAt > now);
}

export function generateVoucherCode(): string {
  return `NW-${randomBytes(3).toString('hex').toUpperCase()}`;
}

export function generateOrderCode(): string {
  return `ORD-${randomBytes(3).toString('hex').toUpperCase()}`;
}
