import type { PricingPackage, ComparisonRow, AddOn } from '@/types';

export const pricingPackages: PricingPackage[] = [
  {
    id: 'basic', // PLACEHOLDER
    name: 'Basic',
    tagline: 'Untuk usaha yang baru mulai tampil online',
    price: 1490000,
    priceNote: 'Belum termasuk domain, hosting, dan pajak (jika berlaku)',
    featured: false,
    highlights: [
      '1 halaman landing page',
      'Tampil rapi di HP dan desktop',
      'Formulir kontak dan tombol WhatsApp',
      '1 putaran revisi',
    ],
  },
  {
    id: 'business', // PLACEHOLDER
    name: 'Business',
    tagline: 'Untuk bisnis yang butuh profil lengkap',
    price: 3490000,
    priceNote: 'Belum termasuk domain, hosting, dan pajak (jika berlaku)',
    featured: true,
    highlights: [
      'Hingga 6 halaman',
      'Desain mengikuti brand Anda',
      'SEO dasar dan Google Search Console',
      '2 putaran revisi',
    ],
  },
  {
    id: 'premium', // PLACEHOLDER
    name: 'Premium',
    tagline: 'Untuk perusahaan yang ingin tampil unggul',
    price: 6990000,
    priceNote: 'Belum termasuk domain, hosting, dan pajak (jika berlaku)',
    featured: false,
    highlights: [
      'Hingga 12 halaman dan artikel',
      'Desain kustom penuh',
      'Riset kata kunci dasar',
      '3 putaran revisi',
    ],
  },
];

export const comparisonRows: ComparisonRow[] = [
  // Cakupan
  {
    group: 'Cakupan',
    label: 'Jumlah halaman',
    values: ['1 halaman', 'Hingga 6 halaman', 'Hingga 12 halaman'],
  },
  {
    group: 'Cakupan',
    label: 'Estimasi pengerjaan',
    values: ['5 hari kerja', '10 hari kerja', '15 hari kerja'],
  },
  {
    group: 'Cakupan',
    label: 'Putaran revisi',
    values: ['1 putaran', '2 putaran', '3 putaran'],
  },
  {
    group: 'Cakupan',
    label: 'Halaman artikel',
    values: [false, false, true],
  },
  // Desain dan teknis
  {
    group: 'Desain dan teknis',
    label: 'Dasar desain',
    values: ['Template yang disesuaikan', 'Mengikuti warna dan font brand', 'Kustom penuh'],
  },
  {
    group: 'Desain dan teknis',
    label: 'Tampilan responsif',
    values: [true, true, true],
  },
  {
    group: 'Desain dan teknis',
    label: 'Formulir kontak dan tombol WhatsApp',
    values: [true, true, true],
  },
  {
    group: 'Desain dan teknis',
    label: 'Peta dan tautan media sosial',
    values: [false, true, true],
  },
  {
    group: 'Desain dan teknis',
    label: 'Pelacakan pengunjung',
    values: [false, true, true],
  },
  {
    group: 'Desain dan teknis',
    label: 'Pengaturan domain dan SSL',
    values: ['Panduan', 'Dibantu', 'Dibantu'],
  },
  // SEO
  {
    group: 'SEO',
    label: 'Judul dan deskripsi tiap halaman',
    values: [true, true, true],
  },
  {
    group: 'SEO',
    label: 'Sitemap dan Google Search Console',
    values: [false, true, true],
  },
  {
    group: 'SEO',
    label: 'Riset kata kunci dasar',
    values: [false, false, true],
  },
  // Dukungan
  {
    group: 'Dukungan',
    label: 'Perbaikan bug setelah rilis',
    values: ['14 hari', '30 hari', '60 hari'],
  },
  {
    group: 'Dukungan',
    label: 'Panduan pengelolaan',
    values: ['Dokumen singkat', 'Dokumen dan video', 'Dokumen, video, dan sesi tanya jawab 30 menit'],
  },
];

export const addOns: AddOn[] = [
  {
    label: 'Halaman tambahan', // PLACEHOLDER
    price: 'Rp 150.000 / halaman',
    note: 'Di luar jumlah halaman paket',
  },
  {
    label: 'Putaran revisi tambahan', // PLACEHOLDER
    price: 'Rp 200.000 / putaran',
    note: 'Satu putaran = satu kumpulan perubahan yang dikirim sekaligus',
  },
  {
    label: 'Penulisan konten', // PLACEHOLDER
    price: 'Rp 100.000 / halaman',
    note: 'Teks disusun tim kami dari brief Anda',
  },
  {
    label: 'Versi bahasa Inggris', // PLACEHOLDER
    price: 'Rp 250.000 / halaman',
    note: 'Sudah termasuk terjemahan',
  },
  {
    label: 'Perawatan bulanan', // PLACEHOLDER
    price: 'Mulai Rp 250.000 / bulan',
    note: 'Pembaruan konten, pemantauan, dan laporan ringkas',
  },
];
