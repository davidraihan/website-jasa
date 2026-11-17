import type { PricingPackage, ComparisonRow, AddOn } from '@/types';

export const pricingPackages: PricingPackage[] = [
  {
    id: 'basic',
    name: 'Starter',
    tagline: 'Portofolio pribadi, CV digital, atau tugas akhir sekolah & kampus',
    price: 199000,
    priceNote: 'Sekali bayar. Pengerjaan cepat 1–2 hari kerja',
    featured: false,
    highlights: [
      '1 halaman portofolio / bio link kustom',
      'Tampil rapi & interaktif di HP dan desktop',
      'Tombol WhatsApp langsung & tautan media sosial',
      '1 putaran revisi & bantuan setup',
    ],
  },
  {
    id: 'business',
    name: 'Kreator & Olshop',
    tagline: 'Untuk jualan online, thrift shop, kreator konten, atau event pensi',
    price: 449000,
    priceNote: 'Sekali bayar. Pengerjaan 3–5 hari kerja',
    featured: true,
    highlights: [
      'Hingga 4 halaman (Beranda, Katalog, Info, Kontak)',
      'Katalog produk/event dengan tombol order ke WhatsApp',
      'Desain modern mengikuti identitas tokomu',
      '2 putaran revisi & panduan kelola konten',
    ],
  },
  {
    id: 'premium',
    name: 'Organisasi & Pro',
    tagline: 'Untuk OSIS, BEM, komunitas hobi, festival, atau brand rintisan',
    price: 899000,
    priceNote: 'Sekali bayar. Pengerjaan 5–7 hari kerja',
    featured: false,
    highlights: [
      'Hingga 8 halaman lengkap & dinamis',
      'Desain kustom penuh sesuai identitas brand/acara',
      'SEO Google dasar & formulir pendaftaran terpadu',
      '3 putaran revisi & garansi perbaikan 30 hari',
    ],
  },
];

export const comparisonRows: ComparisonRow[] = [
  // Cakupan
  {
    group: 'Cakupan',
    label: 'Jumlah halaman',
    values: ['1 halaman', 'Hingga 4 halaman', 'Hingga 8 halaman'],
  },
  {
    group: 'Cakupan',
    label: 'Estimasi pengerjaan',
    values: ['1–2 hari kerja', '3–5 hari kerja', '5–7 hari kerja'],
  },
  {
    group: 'Cakupan',
    label: 'Putaran revisi',
    values: ['1 putaran', '2 putaran', '3 putaran'],
  },
  {
    group: 'Cakupan',
    label: 'Halaman artikel atau blog',
    values: [false, false, true],
  },
  // Desain dan teknis
  {
    group: 'Desain dan teknis',
    label: 'Dasar desain',
    values: ['Template modern disesuaikan', 'Mengikuti warna dan tema tokomu', 'Desain kustom penuh'],
  },
  {
    group: 'Desain dan teknis',
    label: 'Tampilan responsif di HP',
    values: [true, true, true],
  },
  {
    group: 'Desain dan teknis',
    label: 'Tombol order langsung WhatsApp',
    values: [true, true, true],
  },
  {
    group: 'Desain dan teknis',
    label: 'Tautan media sosial & portofolio',
    values: [true, true, true],
  },
  {
    group: 'Desain dan teknis',
    label: 'Formulir kontak / pendaftaran',
    values: [false, true, true],
  },
  {
    group: 'Desain dan teknis',
    label: 'Bantuan setup domain & hosting',
    values: ['Panduan gratis', 'Dibantu setup', 'Dibantu setup penuh'],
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
    label: 'Optimasi kecepatan loading (Lighthouse > 90)',
    values: [true, true, true],
  },
  // Dukungan
  {
    group: 'Dukungan',
    label: 'Garansi perbaikan bug setelah rilis',
    values: ['14 hari', '30 hari', '60 hari'],
  },
  {
    group: 'Dukungan',
    label: 'Panduan pengelolaan mandiri',
    values: ['Dokumen ringkas', 'Dokumen dan video singkat', 'Dokumen, video, dan sesi tanya jawab'],
  },
];

export const addOns: AddOn[] = [
  {
    label: 'Halaman tambahan',
    price: 'Rp 50.000 / halaman',
    note: 'Di luar jumlah halaman paket yang dipilih',
  },
  {
    label: 'Putaran revisi tambahan',
    price: 'Rp 50.000 / putaran',
    note: 'Satu putaran = satu kumpulan perubahan yang dikirim sekaligus',
  },
  {
    label: 'Bantuan penulisan teks / copywriting',
    price: 'Rp 50.000 / halaman',
    note: 'Teks menarik disusun dari ide/materi dasarmu',
  },
  {
    label: 'Setup custom domain (.my.id / .com)',
    price: 'Rp 75.000 / domain',
    note: 'Bantuan menghubungkan nama domain ke websitemu',
  },
  {
    label: 'Perawatan & update berkala',
    price: 'Mulai Rp 99.000 / bulan',
    note: 'Bantuan ganti foto, update teks, dan cek kesehatan web',
  },
];
