import { z } from 'zod';

export const orderSchema = z.object({
  customerName: z.string().trim().min(2, 'Nama minimal 2 karakter').max(80, 'Nama maksimal 80 karakter'),
  customerEmail: z.string().trim().toLowerCase().email('Format email belum benar'),
  customerPhone: z
    .string()
    .trim()
    .regex(/^(\+62|62|0)8[1-9][0-9]{6,11}$/, 'Nomor HP belum benar. Tulis angka saja, contoh: 081234567890'),
  packageId: z.enum(['basic', 'business', 'premium']),
  addons: z.array(z.string().trim().max(120)).max(10),
  notes: z.string().trim().min(10, 'Ceritakan kebutuhan website minimal 10 karakter').max(1500, 'Catatan maksimal 1500 karakter'),
  voucherCode: z.string().trim().max(32).optional(),
  website: z.string().optional(),
});

export type OrderFormValues = z.infer<typeof orderSchema>;
