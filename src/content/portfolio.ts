import type { PortfolioItem } from '@/types';

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'klinik-contoh', // PLACEHOLDER
    title: 'Klinik Contoh',
    category: 'Company profile',
    layout: 'hero',
    summary: 'Profil klinik dengan daftar layanan, jadwal dokter, dan tombol janji temu via WhatsApp.',
    tags: ['Company profile', 'Responsif'],
    isSample: true,
  },
  {
    id: 'katering-contoh', // PLACEHOLDER
    title: 'Katering Contoh',
    category: 'Katalog produk',
    layout: 'catalog',
    summary: 'Katalog menu dengan tombol pesan WhatsApp di setiap paket.',
    tags: ['Katalog', 'WhatsApp'],
    isSample: true,
  },
  {
    id: 'konsultan-contoh', // PLACEHOLDER
    title: 'Konsultan Contoh',
    category: 'Website personal',
    layout: 'article',
    summary: 'Profil konsultan, daftar layanan, dan halaman artikel.',
    tags: ['Personal', 'Artikel'],
    isSample: true,
  },
  {
    id: 'startup-contoh', // PLACEHOLDER
    title: 'Startup Contoh',
    category: 'Landing page',
    layout: 'hero',
    summary: 'Landing page peluncuran produk dengan formulir daftar tunggu.',
    tags: ['Landing page', 'Formulir'],
    isSample: true,
  },
  {
    id: 'toko-contoh', // PLACEHOLDER
    title: 'Toko Contoh',
    category: 'Katalog produk',
    layout: 'catalog',
    summary: 'Katalog produk dengan kategori dan pemesanan via WhatsApp.',
    tags: ['Katalog', 'Kategori'],
    isSample: true,
  },
  {
    id: 'studio-contoh', // PLACEHOLDER
    title: 'Studio Contoh',
    category: 'Redesign',
    layout: 'article',
    summary: 'Redesign website lama: struktur baru, loading lebih ringan, dan SEO dasar.',
    tags: ['Redesign', 'SEO dasar'],
    isSample: true,
  },
];
