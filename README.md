# DEMO Mitra Otomotif — Landing Page Bengkel Mobil

Landing page **konversi-fokus** untuk servis mobil / bengkel mobil dengan integrasi **Booking via WhatsApp** dan **Servis at Home via WhatsApp**. Dibangun dengan **Next.js (App Router)** dan **Tailwind CSS v4**, tanpa CMS — seluruh konten diatur dari **satu file config terpusat**.

> Situs demo. Seluruh nama, harga, kontak, dan ulasan adalah data dummy.

## Fitur

- **Konversi utama via WhatsApp** — setiap CTA membuka `wa.me` dengan pesan yang sudah terisi konteksnya (per layanan, per paket, servis at home, atau umum). Template pesan ada di `src/lib/wa.ts`.
- **Config terpusat tanpa CMS** — identitas bisnis, kontak, jam operasional, layanan, paket harga, keunggulan, testimoni, FAQ, dan statistik semuanya di `src/config/site.ts`. Edit satu file, seluruh halaman ikut berubah.
- **Dark mode bawaan + toggle terang/gelap** — preferensi disimpan di `localStorage`, tanpa flash saat load (script tema inline di `<head>`).
- **8 layanan + 3 paket harga** dengan deskripsi lengkap, estimasi durasi, dan harga "mulai" berformat Rupiah.
- **Mockup percakapan WhatsApp** di seksi Servis at Home + kartu work order dengan total yang dihitung kode.
- **FAQ accordion, marquee layanan, sticky bar mobile, gelembung WA desktop**, smooth-scroll antar seksi.
- **SEO**: metadata dari config, JSON-LD `AutoRepair` (LocalBusiness), favicon SVG.
- **Aksesibilitas & performa**: statis penuh (prerender), fokus keyboard terlihat, dukungan `prefers-reduced-motion`, tanpa dependensi UI berat (ikon: `lucide-react`).

## Design system

| Token       | Nilai                                            |
| ----------- | ------------------------------------------------ |
| Warna brand | Amber industri `#FFB224` (gelap) / `#E28800` (terang) di atas near-black hangat |
| Aksi WA     | Hijau WhatsApp `#1FC760` / `#17984C`             |
| Tipografi   | Archivo (display, uppercase 800–900), Plus Jakarta Sans (body), JetBrains Mono (label & angka) |
| Motif       | Stripe hazard, grid blueprint, nomor seksi mono (`/01`, `/02`, …) |
| Radius      | Kartu `rounded-2xl`, tombol `rounded-lg` — tegas, bukan pill |

Semua token hidup di `src/app/globals.css` (CSS variables + `@theme inline` Tailwind v4).

## Menjalankan

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build produksi
```

## Menyesuaikan konten

1. **Nomor WhatsApp** → `site.contact.whatsapp` (format `62…` tanpa `+`).
2. **Layanan / paket / FAQ / testimoni** → array di `src/config/site.ts`.
3. **Pesan otomatis WA** → `src/lib/wa.ts`.
4. **Warna & font** → `src/app/globals.css` + `src/app/layout.tsx`.
5. Set `site.demo = false` untuk menyembunyikan badge "DEMO".

## Struktur

```
src/
├── app/
│   ├── globals.css      # design tokens & utilities
│   ├── layout.tsx       # font, metadata, script tema
│   ├── page.tsx         # perakitan seksi + JSON-LD
│   └── icon.svg
├── config/
│   └── site.ts          # ← SATU FILE CONFIG TERPUSAT
├── lib/
│   ├── wa.ts            # pembuat link & template pesan WA
│   ├── format.ts        # format Rupiah & inisial
│   └── cn.ts
└── components/          # 18 komponen seksi & UI
```
