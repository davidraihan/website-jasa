export const siteConfig = {
  name: 'NamaBrand', // PLACEHOLDER
  legalName: 'NamaBrand Studio', // PLACEHOLDER
  tagline: 'Website yang membuat calon pelanggan menghubungi Anda', // PLACEHOLDER
  description:
    'Jasa pembuatan company profile, landing page, dan website katalog untuk UMKM, startup, dan perusahaan. Harga jelas, konsultasi via WhatsApp.', // PLACEHOLDER
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, ''),
  locale: 'id_ID',
  whatsappNumber: '6281200000000', // PLACEHOLDER: kode negara tanpa "+" dan tanpa 0 di depan
  whatsappDisplay: '0812-0000-0000', // PLACEHOLDER
  email: 'halo@namabrand.example', // PLACEHOLDER
  address: 'Jl. Contoh No. 123, Kecamatan Contoh, Kota Contoh, Provinsi Contoh 12345', // PLACEHOLDER
  hours: 'Senin–Jumat, 09.00–17.00 WIB', // PLACEHOLDER
  social: { instagram: '', linkedin: '', youtube: '' }, // PLACEHOLDER: kosong = tidak ditampilkan
  navItems: [
    { label: 'Beranda', href: '/' },
    { label: 'Layanan', href: '/layanan' },
    { label: 'Paket harga', href: '/paket-harga' },
    { label: 'Portofolio', href: '/portofolio' },
    { label: 'Tentang', href: '/tentang' },
    { label: 'Kontak', href: '/kontak' },
  ],
} as const;
