import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'Nama minimal 2 karakter').max(80, 'Nama maksimal 80 karakter'),
  email: z.string().trim().toLowerCase().email('Format email belum benar').max(254, 'Email maksimal 254 karakter'),
  password: z
    .string()
    .min(8, 'Kata sandi minimal 8 karakter')
    .max(100, 'Kata sandi maksimal 100 karakter'),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Format email belum benar').max(254, 'Email maksimal 254 karakter'),
  password: z.string().min(1, 'Kata sandi wajib diisi').max(100, 'Kata sandi maksimal 100 karakter'),
});

export type RegisterValues = z.infer<typeof registerSchema>;
export type LoginValues = z.infer<typeof loginSchema>;
