# Website Jasa Pembuatan Website (Next.js)

Website profil bisnis jasa pembuatan website profesional berbasis Next.js App Router, TypeScript, dan Tailwind CSS bertema visual "cetak biru" (blueprint).

---

## Cara Menjalankan

### Kebutuhan Sistem
- Node.js LTS (>= 20.9.x)
- npm

### 1. Instalasi Dependensi
```bash
npm install
```

### 2. Menjalankan Server Pengembangan (Dev)
```bash
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) pada browser Anda.

### 3. Build & Jalankan Mode Produksi
```bash
npm run build
npm start
```

### 4. Pengecekan Kualitas (Lint & Type-Check)
```bash
npm run lint
npx tsc --noEmit
```

---

## Struktur Folder

```text
src/
├── app/
│   ├── api/contact/route.ts       # Endpoint API kontak & rate limiter
│   ├── kontak/page.tsx            # Halaman Hubungi Kami (/kontak)
│   ├── layanan/page.tsx           # Halaman Layanan (/layanan)
│   ├── paket-harga/page.tsx       # Halaman Paket Harga (/paket-harga)
│   ├── portofolio/page.tsx        # Halaman Portofolio (/portofolio)
│   ├── tentang/page.tsx           # Halaman Tentang Kami (/tentang)
│   ├── globals.css                # Token tema Tailwind v4 & keyframes wire-draw
│   ├── icon.svg                   # Favicon SVG bernuansa cetak biru
│   ├── layout.tsx                 # Root layout, Google Fonts (Bricolage & Instrument), Navbar, Footer
│   ├── not-found.tsx              # Halaman 404 kustom
│   ├── opengraph-image.tsx        # Dinamis Open Graph Image (next/og)
│   ├── page.tsx                   # Halaman Beranda (/)
│   ├── robots.ts                  # robots.txt otomatis
│   └── sitemap.ts                 # sitemap.xml otomatis
├── components/
│   ├── cards/                     # PortfolioCard, PricingCard, ServiceCard, TestimonialCard
│   ├── contact/                   # ContactForm (Client component dengan Zod & Hook Form)
│   ├── faq/                       # FaqAccordion (Native details/summary)
│   ├── layout/                    # Navbar, Footer, SkipLink, WhatsAppFloatingButton
│   ├── pricing/                   # PricingComparisonTable, AddOnTable
│   ├── sections/                  # Hero, HeroBlueprint, ValueProposition, ServicesGrid, ProcessSteps, PricingSummary, Testimonials, FaqSection, CtaBanner
│   ├── seo/                       # JsonLd
│   └── ui/                        # Badge, ButtonLink, Container, PageHeader, Section
├── config/
│   └── site.ts                    # Identitas merek, kontak WhatsApp, email, dan alamat
├── content/                       # Seluruh data salinan & konten teks (terpisah dari tampilan)
├── lib/                           # Helper cn, formatRupiah, buildWhatsAppUrl, createPageMetadata, rate-limit
│   └── validations/contact.ts     # Skema validasi Zod form kontak
└── types/
    └── index.ts                   # Tipe TypeScript global
```

---

## Cara Mengganti Konten & Identitas Brand

Semua data identitas dan teks dipisahkan dari komponen tampilan JSX:

1. **Identitas Perusahaan / Brand**: Edit `src/config/site.ts`
   - `name`: Nama brand
   - `whatsappNumber`: Nomor WhatsApp format internasional tanpa `+` (contoh: `6281200000000`)
   - `whatsappDisplay`: Format tampilan nomor WhatsApp
   - `email`: Alamat email resmi
   - `address`: Alamat kantor / usaha
   - `hours`: Jam operasional
2. **Paket & Harga**: Edit `src/content/packages.ts` (Tier harga, fitur, perbandingan, add-on)
3. **Layanan**: Edit `src/content/services.ts`
4. **Portofolio**: Edit `src/content/portfolio.ts`
5. **Testimoni**: Edit `src/content/testimonials.ts`
6. **FAQ**: Edit `src/content/faqs.ts`
7. **Tentang Kami**: Edit `src/content/about.ts`
8. **Keunggulan & Proses**: Edit `src/content/value-props.ts` dan `src/content/process.ts`

---

## Environment Variables

Salin `.env.example` ke `.env.local` saat pengembangan:

| Variabel | Keterangan | Wajib di Produksi? |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL domain situs (contoh: `https://domain-anda.com`), tanpa trailing slash | Ya |
| `CONTACT_WEBHOOK_URL` | URL webhook tujuan penerima pesan formulir (Make, n8n, Slack, dsb.) | Ya (di dev jika kosong, pesan dicetak ke log dev) |

---

## Checklist Go-Live

Sebelum meluncurkan ke domain produksi:
- [ ] Ganti seluruh teks placeholder: Jalankan `grep -rn "PLACEHOLDER" src` dan ganti nilainya dengan data nyata usaha Anda.
- [ ] Tangani data contoh (`isSample`): Periksa `grep -rn "isSample: true" src` untuk memperbarui testimoni dan portofolio dengan data klien riil atau sembunyikan section contoh.
- [ ] Atur environment variables `NEXT_PUBLIC_SITE_URL` dan `CONTACT_WEBHOOK_URL` pada dashboard hosting (Vercel).
- [ ] Uji pengiriman formulir kontak di produksi dan pastikan payload masuk ke webhook Anda.
- [ ] Daftarkan sitemap (`https://domain-anda.com/sitemap.xml`) ke Google Search Console.

---

## Asumsi dan Keputusan

1. **Framework & Engine**: Menggunakan Next.js 16 (App Router) dengan Tailwind CSS v4 bawaan `@tailwindcss/turbopack`. Token warna didefinisikan menggunakan direktif `@theme` dan variabel CSS pada `src/app/globals.css`.
2. **Runtime Metadata & Cache**: Node.js runtime digunakan untuk prerendering `opengraph-image.tsx` dan `sitemap.ts` guna memastikan kompatibilitas penuh dengan static export/caching Next.js 16 tanpa menggunakan runtime Edge yang deprecated.
3. **Komponen Client**: Hanya 2 komponen interaktif yang menggunakan `"use client"`: `Navbar` (untuk kontrol state mobile menu) dan `ContactForm` (untuk manipulasi input formulir dan umpan balik submit). Komponen lainnya, termasuk akordeon FAQ, menggunakan Server Component dan elemen semantik HTML5 murni (`<details>` dan `<summary>`).
4. **Validasi Formulir & Honeypot**: Field honeypot `website` menggunakan posisi off-screen (`absolute -left-[9999px]`) tanpa `display: none` agar tetap terbaca oleh bot spam namun tidak dapat diakses pengguna biasa. Ketika field ini terisi, endpoint mengembalikan `200 OK` tanpa meneruskan ke webhook untuk mencegah deteksi bot.
5. **Pencegahan Penyalahgunaan (Rate Limit)**: Menggunakan pemblokir permintaan dalam memori (sliding window 10 menit, batas 5 request per IP) sebagai lapis pertahanan dasar.
