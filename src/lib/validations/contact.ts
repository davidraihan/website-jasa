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
  basic: 'Starter',
  business: 'Kreator & Olshop',
  premium: 'Organisasi & Pro',
};

export const materialLabels: Record<(typeof materialValues)[number], string> = {
  siap: 'Materi sudah siap (teks, logo, foto)',
  sebagian: 'Sebagian sudah ada',
  belum: 'Belum ada, perlu dibantu',
};

export const contactSchema = z.object({
  nama: z.string().trim().min(2, 'Nama minimal 2 karakter').max(80, 'Nama maksimal 80 karakter'),
  email: z.string().trim().toLowerCase().email('Format email belum benar'),
  phone: z
    .string()
    .trim()
    .regex(/^(\+62|62|0)8[1-9][0-9]{6,11}$/, 'Nomor HP belum benar. Tulis angka saja, contoh: 081234567890'),
  jenisKebutuhan: z.enum(needValues),
  paket: z.enum(packageValues),
  kesiapanMateri: z.enum(materialValues),
  pesan: z.string().trim().min(10, 'Pesan minimal 10 karakter').max(1000, 'Pesan maksimal 1000 karakter'),
  voucherCode: z.string().trim().max(32).optional(),
  website: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
