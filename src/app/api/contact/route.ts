import { NextResponse } from 'next/server';
import { contactSchema } from '@/lib/validations/contact';
import { isRateLimited } from '@/lib/rate-limit';

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, message: 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.' },
      { status: 429 },
    );
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: 'Format data tidak valid.' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, message: 'Data belum lengkap atau belum benar.' }, { status: 422 });
  }

  const { website, ...lead } = parsed.data;
  if (website) {
    return NextResponse.json({ ok: true }); // honeypot terisi: anggap bot, jangan beri petunjuk
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) {
    if (process.env.NODE_ENV === 'development') {
      console.info('[contact:dev]', lead);
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json(
      { ok: false, message: 'Formulir sedang tidak tersedia. Silakan hubungi kami lewat WhatsApp.' },
      { status: 503 },
    );
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: `Prospek baru dari ${lead.nama} (${lead.jenisKebutuhan}, paket: ${lead.paket})`,
        ...lead,
        receivedAt: new Date().toISOString(),
      }),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch {
    return NextResponse.json({ ok: false, message: 'Pesan belum terkirim. Silakan coba lagi.' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
