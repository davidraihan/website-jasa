import { z } from 'zod';

export const needValues = ['company-profile', 'landing-page', 'katalog', 'personal', 'revamp', 'lainnya'] as const;
export const packageValues = ['belum-tahu', 'basic', 'business', 'premium'] as const;
export const materialValues = ['siap', 'sebagian', 'belum'] as const;

export const needLabels: Record<(typeof needValues)[number], string> = {
  'company-profile': 'Website company profile',
  'landing-page': 'Landing page',
  katalog: 'Website katalog produk',
  personal: 'Website personal atau portofolio',
  revamp: 'Redesign website lama',
  lainnya: 'Lainnya',
};

export const packageLabels: Record<(typeof packageValues)[number], string> = {
  'belum-tahu': 'Belum tahu, mohon disarankan',
  basic: 'Starter (Rp 199.000)',
  business: 'Kreator & Olshop (Rp 449.000)',
  premium: 'Organisasi & Pro (Rp 899.000)',
};

export const materialLabels: Record<(typeof materialValues)[number], string> = {
  siap: 'Materi sudah siap (teks, logo, foto)',
  sebagian: 'Sebagian sudah ada',
  belum: 'Belum ada, perlu dibantu',
};

export const contactSchema = z.object({
  nama: z.string().trim().min(2, 'Nama minimal 2 karakter').max(80, 'Nama maksimal 80 karakter'),
  email: z.string().trim().email('Format email belum benar'),
  whatsapp: z
    .string()
    .trim()
    .regex(/^(\+62|62|0)8[1-9][0-9]{6,11}$/, 'Nomor WhatsApp belum benar. Tulis angka saja, contoh: 081234567890'),
  jenisKebutuhan: z.enum(needValues),
  paket: z.enum(packageValues),
  kesiapanMateri: z.enum(materialValues),
  pesan: z.string().trim().min(10, 'Pesan minimal 10 karakter').max(1000, 'Pesan maksimal 1000 karakter'),
  website: z.string().optional(), // honeypot: jika terisi, route menganggap bot dan mengembalikan 200
});

export type ContactFormValues = z.infer<typeof contactSchema>;
