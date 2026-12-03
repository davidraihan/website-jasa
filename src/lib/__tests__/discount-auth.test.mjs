import test from 'node:test';
import assert from 'node:assert/strict';
import { hashPassword, verifyPassword, hashSessionToken } from '../password.ts';
import {
  DISCOUNT_DURATION_MS,
  generateOrderCode,
  generateVoucherCode,
  getDiscountedPrice,
  getPackageDiscount,
  isClaimActive,
} from '../discounts.ts';
import { safeEqualText, signAdminToken, verifyAdminToken } from '../admin-token.ts';

test('password hashing verifies matching password and rejects wrong one', () => {
  const hash = hashPassword('rahasia123');
  assert.equal(verifyPassword('rahasia123', hash), true);
  assert.equal(verifyPassword('salah123', hash), false);
  assert.equal(verifyPassword('rahasia123', 'invalid'), false);
  assert.notEqual(hashSessionToken('abc'), 'abc');
});

test('tiered discounts calculate default and custom admin prices cleanly', () => {
  assert.equal(getPackageDiscount('basic'), 25_000);
  assert.equal(getPackageDiscount('business'), 75_000);
  assert.equal(getPackageDiscount('premium'), 150_000);

  assert.equal(getDiscountedPrice('basic', 199_000), 174_000);
  assert.equal(getDiscountedPrice('business', 449_000), 374_000);
  assert.equal(getDiscountedPrice('premium', 899_000), 749_000);
  assert.equal(getDiscountedPrice('business', 500_000, 100_000), 400_000);

  const now = 1_700_000_000_000;
  assert.equal(isClaimActive({ expiresAt: now + DISCOUNT_DURATION_MS }, now), true);
  assert.equal(isClaimActive({ expiresAt: now - 1 }, now), false);
  assert.equal(isClaimActive(null, now), false);
  assert.match(generateVoucherCode(), /^NW-[A-F0-9]{6}$/);
  assert.match(generateOrderCode(), /^ORD-[A-F0-9]{6}$/);
});

test('admin HMAC session tokens validate, reject tampering, and respect expiry', () => {
  const secret = 'test-admin-secret';
  const now = 1_700_000_000_000;
  const token = signAdminToken({ email: 'admin@nextweb.id', exp: now + 60_000 }, secret);

  const verified = verifyAdminToken(token, secret, now);
  assert.deepEqual(verified, { email: 'admin@nextweb.id', exp: now + 60_000 });

  assert.equal(verifyAdminToken(token + 'x', secret, now), null);
  assert.equal(verifyAdminToken(token, 'wrong-secret', now), null);
  assert.equal(verifyAdminToken(token, secret, now + 60_001), null);
  assert.equal(safeEqualText('abc', 'abc'), true);
  assert.equal(safeEqualText('abc', 'abcd'), false);
});
