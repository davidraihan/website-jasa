import type { Service } from '@/types';

export const services: Service[] = [
  {
    id: 'company-profile', // PLACEHOLDER
    title: 'Website company profile',
    summary:
      'Halaman resmi yang menjelaskan siapa Anda, apa yang ditawarkan, dan cara menghubungi.',
    idealFor: 'Perusahaan, kontraktor, klinik, sekolah, lembaga',
    deliverables: [
      'Halaman Beranda, Tentang, Layanan, Kontak',
      'Galeri atau portofolio',
      'Formulir kontak dan tombol WhatsApp',
    ],
  },
  {
    id: 'landing-page', // PLACEHOLDER
    title: 'Landing page kampanye',
    summary:
      'Satu halaman fokus untuk iklan, peluncuran produk, atau pendaftaran acara.',
    idealFor: 'Startup, UMKM, penyelenggara acara',
    deliverables: [
      'Struktur salinan berorientasi aksi',
      'Tombol ajakan yang jelas',
      'Pelacakan dasar (opsional)',
    ],
  },
  {
    id: 'katalog', // PLACEHOLDER
    title: 'Website katalog produk',
    summary:
      'Tampilkan produk dan terima pesanan lewat WhatsApp tanpa keranjang belanja yang rumit.',
    idealFor: 'UMKM, toko, distributor',
    deliverables: [
      'Halaman katalog dan detail produk',
      'Tombol pesan WhatsApp per produk',
      'Kategori produk',
    ],
  },
  {
    id: 'personal', // PLACEHOLDER
    title: 'Website personal dan portofolio',
    summary:
      'Tampilkan karya, pengalaman, dan layanan Anda dalam satu alamat yang mudah dibagikan.',
    idealFor: 'Freelancer, konsultan, kreator',
    deliverables: [
      'Profil dan galeri karya',
      'Daftar layanan dan tarif',
      'Tautan kontak dan media sosial',
    ],
  },
  {
    id: 'revamp', // PLACEHOLDER
    title: 'Redesign website lama',
    summary:
      'Rapikan tampilan, percepat loading, dan perbaiki struktur website yang sudah ada.',
    idealFor: 'Bisnis dengan website usang atau lambat',
    deliverables: [
      'Audit singkat website lama',
      'Desain ulang dan migrasi konten',
      'Perbaikan kecepatan dan SEO dasar',
    ],
  },
  {
    id: 'maintenance', // PLACEHOLDER
    title: 'Perawatan dan optimasi',
    summary:
      'Pembaruan konten, pemantauan, dan perbaikan rutin supaya website tetap sehat.',
    idealFor: 'Pemilik website yang tidak sempat mengelola sendiri',
    deliverables: [
      'Pembaruan konten bulanan',
      'Pembaruan keamanan dasar',
      'Laporan ringkas bulanan',
    ],
  },
];
