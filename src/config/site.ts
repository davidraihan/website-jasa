export const siteConfig = {
  name: 'nextweb',
  legalName: 'Nextweb Studio',
  tagline: 'Website modern & terjangkau untuk portofolio, organisasi, dan bisnismu',
  description:
    'Jasa pembuatan website modern, portofolio, dan landing page untuk pelajar, mahasiswa, kreator, dan bisnis pemula. Desain rapi, harga pas di kantong, konsultasi via WhatsApp.',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, ''),
  locale: 'id_ID',
  whatsappNumber: '6283116782202',
  whatsappDisplay: '0831-1678-2202',
  email: 'halo@nextweb.id',
  address: 'Indonesia',
  hours: 'Senin–Sabtu, 09.00–21.00 WIB',
  social: { instagram: '', linkedin: '', youtube: '' },
  navItems: [
    { label: 'Beranda', href: '/' },
    { label: 'Layanan', href: '/layanan' },
    { label: 'Paket harga', href: '/paket-harga' },
    { label: 'Portofolio', href: '/portofolio' },
    { label: 'Tentang', href: '/tentang' },
    { label: 'Kontak', href: '/kontak' },
  ],
} as const;
