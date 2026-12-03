import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { getDb } from '@/db';
import { consultations } from '@/db/schema';
import { contactSchema } from '@/lib/validations/contact';
import { enforceRateLimit } from '@/lib/rate-limit';
import { getClientIp, rejectCrossOrigin } from '@/lib/security';
import { getCurrentAuth } from '@/lib/auth';
import { getPackageDiscount, isClaimActive } from '@/lib/discounts';
import { getPackages } from '@/lib/store-data';

export async function POST(request: Request) {
  const originRejection = rejectCrossOrigin(request, '/api/contact');
  if (originRejection) return originRejection;

  const ip = getClientIp(request);
  const ipLimited = ip ? enforceRateLimit(`contact:ip:${ip}`) : null;
  if (ipLimited) return ipLimited;

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: 'Format data tidak valid.' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? 'Data belum lengkap atau belum benar.';
    return NextResponse.json({ ok: false, message: firstIssue }, { status: 422 });
  }

  if (!ip) {
    const emailLimited = enforceRateLimit(`contact:email:${parsed.data.email}`);
    if (emailLimited) return emailLimited;
  }

  const { website, voucherCode, ...lead } = parsed.data;
  if (website) {
    return NextResponse.json({ ok: true });
  }

  const auth = await getCurrentAuth();
  const verifiedVoucher =
    voucherCode && auth?.claim && isClaimActive(auth.claim) && auth.claim.code === voucherCode
      ? auth.claim.code
      : null;

  let discountAmount: number | undefined;
  if (verifiedVoucher && lead.paket !== 'belum-tahu') {
    const pkgs = await getPackages();
    const matched = pkgs.find((p) => p.id === lead.paket);
    discountAmount = getPackageDiscount(lead.paket, matched?.discountAmount);
  }

  const db = await getDb();
  await db
    .insert(consultations)
    .values({
      id: randomUUID(),
      nama: lead.nama,
      email: lead.email,
      phone: lead.phone,
      jenisKebutuhan: lead.jenisKebutuhan,
      paket: lead.paket,
      kesiapanMateri: lead.kesiapanMateri,
      pesan: lead.pesan,
      voucherCode: verifiedVoucher,
      status: 'new',
      createdAt: Date.now(),
    })
    .run();

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(5000),
        body: JSON.stringify({
          text: `Konsultasi baru dari ${lead.nama} (${lead.jenisKebutuhan}, paket: ${lead.paket}${verifiedVoucher ? `, voucher: ${verifiedVoucher}` : ''})`,
          ...lead,
          ...(verifiedVoucher ? { voucherCode: verifiedVoucher, discountAmount } : {}),
          receivedAt: new Date().toISOString(),
        }),
      });
    } catch {
      // Tetap sukses karena data sudah tersimpan di SQLite admin dashboard
    }
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
