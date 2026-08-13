# Sari Roti — Rotinya Indonesia

Implementasi halaman Beranda dari desain Figma **SARI ROTI**
(file key `Rn9DKPG12C6nG3NIBUMyUS`, frame `Desktop - 1` & `iPhone 16 & 17 Pro Max - 1`).

## Menjalankan

```bash
npm run dev     # http://localhost:3000
npm run build   # production build
```

Butuh Node 18.18+. Di mesin ini Node 22 terpasang di `~/.local/node-22`
dengan symlink di `~/bin` — bukan lewat Homebrew.

## Struktur

```
src/
  app/
    layout.tsx      Poppins (400/500/600/700) + metadata
    globals.css     design token + keyframes marquee + mask busur hero
    page.tsx        susunan section Beranda
  components/
    Navbar.tsx      nav desktop + panel mobile
    Hero.tsx        judul, kolom cari, marquee produk melengkung
    About.tsx       "Perjalanan Rasa, Kualitas, dan Kepercayaan" + statistik
    Solutions.tsx   kartu Keluarga & Bisnis
    Investor.tsx    band navy dengan foto + gradasi
    Partner.tsx     tombol Distributor / Agent
    Careers.tsx     dua kolom foto berjalan vertikal
    News.tsx        4 kartu Berita Terkini
    Footer.tsx      menu, kontak, media sosial, bar legal
    ui.tsx          ArrowLink, PillButton, GhostButton
    Swirl.tsx       ikon & watermark pusaran
    Reveal.tsx      animasi muncul saat scroll (Framer Motion)
  lib/
    content.ts      SEMUA teks & data, diambil dari Figma
```

Mau ubah teks? Cukup edit `src/lib/content.ts` — komponen tidak menyimpan teks.

## Design token

Didefinisikan di `globals.css` blok `@theme`, dipakai sebagai class Tailwind
(`text-navy`, `bg-cream`, dst).

| Token | Hex | Pemakaian |
|---|---|---|
| `navy` | `#011689` | warna utama, judul hero |
| `navy-deep` | `#000E59` | bar media sosial |
| `gold` | `#EEAF33` | aksen, garis header |
| `brown` | `#4F2E1E` | judul section |
| `cream` | `#FFFBF2` | latar section |
| `red` | `#DC1F26` | aksen kecil |
| `ink` | `#404040` | teks isi |

Font: **Poppins** via `next/font/google` (self-hosted otomatis, tanpa request
ke Google saat runtime).

## Animasi

Nilainya diambil dari data prototype Figma, bukan tebakan:

| Di Figma | Di kode |
|---|---|
| `AFTER_TIMEOUT` → Smart Animate **10s LINEAR**, berulang (Component 1) | marquee produk hero — `--animate-marquee-x` |
| Idem (Component 3 & 4) | dua kolom foto Karir — `--animate-marquee-y` |
| Smart Animate **300ms ease-in-out** | `Reveal` saat masuk viewport |
| Smart Animate **200ms ease-in** | transisi hover tombol & link |

Marquee bekerja dengan menggandakan daftar 2x lalu menggeser `-50%`, sehingga
sambungannya mulus. Hover pada strip produk akan menjeda animasinya.
`prefers-reduced-motion` dihormati — semua animasi dimatikan.

## Aset

`public/img/` — 25 file, total **1,2 MB** (dari 74 MB aset mentah Figma).
Foto dikonversi ke WebP; logo & pusaran tetap PNG karena butuh transparansi.

Crop tiap foto produk mengikuti `imageTransform` dari Figma, bukan
`object-cover`, supaya framing-nya sama persis dengan desain.

## Catatan tentang desain aslinya

Empat typo di Figma sudah diperbaiki di kode. Sampaikan ke pembuat desainnya
agar file Figma-nya ikut diperbarui:

| Di Figma | Di kode |
|---|---|
| Tetang Sari Roti | **Tentang** Sari Roti |
| Mintra Profesional | **Mitra** Profesional |
| Pabrik Beroprasi | Pabrik **Beroperasi** |
| Miss Roti Tingkakan kualitas | Miss Roti **Tingkatkan** kualitas |

## Belum dikerjakan

Frame `Desktop - 2`, `Desktop - 3` dan tiga frame mobile pasangannya belum
diimplementasikan — semua tautan nav saat ini mengarah ke rute yang belum ada.
