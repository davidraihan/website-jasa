import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { getDb } from '@/db';
import { orders } from '@/db/schema';
import { getCurrentAuth } from '@/lib/auth';
import { generateOrderCode, getPackageDiscount, isClaimActive } from '@/lib/discounts';
import { enforceRateLimit } from '@/lib/rate-limit';
import { getClientIp, rejectCrossOrigin } from '@/lib/security';
import { getAddOns, getPackages, getPromoSettings } from '@/lib/store-data';
import { orderSchema } from '@/lib/validations/order';

export async function POST(request: Request) {
  const originRejection = rejectCrossOrigin(request, '/api/orders');
  if (originRejection) return originRejection;

  const ip = getClientIp(request);
  const ipLimited = ip ? enforceRateLimit(`order:ip:${ip}`) : null;
  if (ipLimited) return ipLimited;

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: 'Format data tidak valid.' }, { status: 400 });
  }

  const parsed = orderSchema.safeParse(json);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? 'Data pesanan belum lengkap atau belum benar.';
    return NextResponse.json({ ok: false, message: firstIssue }, { status: 422 });
  }

  if (!ip) {
    const emailLimited = enforceRateLimit(`order:email:${parsed.data.customerEmail}`);
    if (emailLimited) return emailLimited;
  }

  const { website, voucherCode, addons: requestedAddons, ...input } = parsed.data;
  if (website) {
    return NextResponse.json({ ok: true });
  }

  const [allPackages, allAddOns, promo, auth] = await Promise.all([
    getPackages(),
    getAddOns(),
    getPromoSettings(),
    getCurrentAuth(),
  ]);

  const selectedPkg = allPackages.find((p) => p.id === input.packageId);
  if (!selectedPkg) {
    return NextResponse.json({ ok: false, message: 'Paket tidak ditemukan.' }, { status: 404 });
  }

  const validAddonLabels = new Set(allAddOns.map((a) => a.label));
  const sanitizedAddons = requestedAddons.filter((label) => validAddonLabels.has(label));

  const hasValidVoucher =
    Boolean(voucherCode) &&
    promo.enabled &&
    Boolean(auth?.claim && isClaimActive(auth.claim) && auth.claim.code === voucherCode);

  const discountAmount = hasValidVoucher
    ? getPackageDiscount(selectedPkg.id, selectedPkg.discountAmount)
    : 0;
  const finalPrice = Math.max(0, selectedPkg.price - discountAmount);
  const now = Date.now();
  const id = randomUUID();
  const orderCode = generateOrderCode();

  const db = await getDb();
  await db
    .insert(orders)
    .values({
      id,
      orderCode,
      userId: auth?.user.id ?? null,
      customerName: input.customerName,
      customerEmail: input.customerEmail,
      customerPhone: input.customerPhone,
      packageId: selectedPkg.id,
      packageName: selectedPkg.name,
      basePrice: selectedPkg.price,
      discountAmount,
      finalPrice,
      voucherCode: hasValidVoucher ? auth!.claim!.code : null,
      addonsJson: JSON.stringify(sanitizedAddons),
      notes: input.notes,
      status: 'pending',
      adminNote: '',
      createdAt: now,
      updatedAt: now,
    })
    .run();

  return NextResponse.json(
    {
      ok: true,
      order: {
        id,
        orderCode,
        packageName: selectedPkg.name,
        basePrice: selectedPkg.price,
        discountAmount,
        finalPrice,
        voucherCode: hasValidVoucher ? auth!.claim!.code : null,
      },
    },
    { status: 201 },
  );
}
