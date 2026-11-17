import { siteConfig } from '@/config/site';

export interface WorkValue {
  title: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
}

export const aboutContent = {
  title: 'Tim kecil dengan standar kerja yang jelas', // PLACEHOLDER
  description: 'Kenali cara kami bekerja dan apa yang kami pegang di setiap proyek.', // PLACEHOLDER
  paragraphs: [
    `${siteConfig.name} adalah tim kecil pembuat website. Kami mengerjakan website untuk UMKM, startup, perusahaan, dan freelancer dengan satu prinsip: pengunjung harus cepat paham dan mudah menghubungi Anda.`, // PLACEHOLDER
    'Setiap proyek dimulai dari tujuan bisnis, bukan dari template. Kami menuliskan ruang lingkup, harga, dan jadwal di awal, lalu mengerjakannya selangkah demi selangkah dengan persetujuan Anda.', // PLACEHOLDER
  ],
  values: [
    {
      title: 'Jelas di awal', // PLACEHOLDER
      description: 'Ruang lingkup, harga, dan jadwal tertulis sebelum pekerjaan dimulai.',
    },
    {
      title: 'Dibuat untuk layar kecil', // PLACEHOLDER
      description: 'Kami merancang dari ukuran ponsel, lalu memperluasnya ke tablet dan desktop.',
    },
    {
      title: 'Mudah dirawat', // PLACEHOLDER
      description: 'Kode rapi dan terdokumentasi, sehingga perubahan di kemudian hari tidak mahal.',
    },
  ] as WorkValue[],
  team: [
    { name: 'Nama Anggota 1', role: 'Pendiri dan Lead Developer' }, // PLACEHOLDER
    { name: 'Nama Anggota 2', role: 'Desainer UI' }, // PLACEHOLDER
    { name: 'Nama Anggota 3', role: 'Manajer Proyek' }, // PLACEHOLDER
  ] as TeamMember[],
  standards: [
    'Skor Lighthouse di atas 90 untuk semua metrik',
    'Kontras warna memenuhi standar aksesibilitas WCAG AA',
    'Tampilan rapi dan proporsional di layar ponsel hingga desktop',
  ],
};
