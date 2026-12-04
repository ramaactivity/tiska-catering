# Audit teknis tiskacatering.com, 4 Des 2026

Semua angka di bawah DIUKUR langsung (curl + parsing HTML 36 URL sitemap), kecuali yang ditandai "perkiraan". **PageSpeed Insights: GAGAL.** API v5 tanpa key membalas HTTP 429 (kuota harian habis) untuk ketiga URL, jadi tidak ada angka LCP/INP/CLS di laporan ini. Jalankan ulang dengan API key, atau lewat pagespeed.web.dev.

## Perbaikan 29-30 Sep yang masih bertahan (terverifikasi)
- 36/36 URL status 200, satu H1 per halaman, canonical self-referencing (beranda memakai `https://tiskacatering.com` tanpa slash, konsisten), `index, follow`.
- Hreflang id/en/x-default berpasangan di semua 36 halaman; 0 title dobel, 0 deskripsi dobel (termasuk id vs en).
- JSON-LD valid di 6 halaman yang diperiksa (beranda, korporat, area Jakarta, /tentang, artikel id+en). `@graph` memakai `#organization` dan `#website` yang sama; 0 `@id` menggantung. Artikel punya `@id` sendiri.
- Redirect: http→https, www→apex, `/layanan/`→`/layanan`, `/en/`→`/en`, `*.php`→`/` semuanya 308 satu hop. 404 benar untuk URL ngawur.
- Header: HSTS, nosniff, X-Frame-Options, Referrer-Policy ada. ISR aktif: `/`, `/layanan*`, `/tentang`, `/en` = `x-vercel-cache: HIT`. PDF company profile sekarang 200.
- 0 gambar tanpa atribut alt (total 95 gambar di beranda); sample alt deskriptif.

## CRITICAL
Tidak ada.

## HIGH
**H1. Artikel /kabar tidak ter-cache (regresi dari fix ISR).** `/kabar/membaca-biaya-katering`, `/kabar/kapan-sebaiknya-memesan-katering`, `/kabar/dari-dapur-bogor-ke-meja-jakarta`: `cache-control: private, no-cache, no-store`, `x-vercel-cache: MISS` (diukur, 3 dari 3). Halaman landing lain HIT. Dampak: TTFB lebih lambat (perkiraan, pola sama dengan masalah beranda sebelum fix; belum diukur karena PSI 429) dan tidak bisa masuk bfcache. Fix: cari `force-dynamic` atau `cookies()/headers()/searchParams` di `app/**/kabar/[slug]/page.tsx`, ganti ke `revalidate` + `generateStaticParams`, pastikan `revalidatePath` ada di action admin Kabar.

**H2. Hanya 3 artikel Kabar, tiap artikel hanya 4 inlink** (diukur: dari /kabar, /en/news, dan 2 artikel lain; 0 dari halaman layanan/area/beranda). Padahal 11 halaman lain mendapat 17-19 inlink dari footer/nav. Artikel tentang biaya dan waktu pesan adalah konten komersial yang mestinya dikaitkan ke `/layanan/katering-korporat` dan area Jakarta. Fix: blok "Baca juga" di tiap landing page + tautan kontekstual dari artikel ke layanan/area (anchor deskriptif). Total artikel 3 juga tipis untuk strategi konten; itu urusan konten, bukan teknis.

**H3. H1 beranda masih slogan "Celebrate Love..." (belum diubah dari butir 2.4 audit lama).** Diukur: `/` H1 diawali "Celebrate ". `og:title` dan `<title>` sudah benar ("Katering Premium Jakarta & Bogor sejak 1980"), jadi risiko judul SERP berbahasa Inggris sudah turun, tapi H1 tetap tidak menyebut layanan/kota. Fix: H1 memuat "Katering premium Jakarta & Bogor sejak 1980", slogan jadi sub-baris.

## MEDIUM
**M1. Title kepanjangan di 24+ halaman.** Diukur: panjang 62-74 karakter di mayoritas (target <=60 karakter, perkiraan batas potong ~600 px). Contoh: `/area/depok-bekasi` 72, `/en/areas/sentul-cibinong` 74, `/kabar/membaca-biaya-katering` 68 (en: 74). Beranda 64. Fix: hilangkan " | Tiska Catering" suffix atau pendekkan frasa; nama merek cukup di akhir.

**M2. Meta description kepanjangan (>160) di ~20 halaman.** Diukur: `/en/services/corporate-catering` 204, `/en/services/wedding-catering` 196, `/en/areas/*` 166-189, `/layanan` 180. Google akan memotong atau menulis ulang. Fix: batasi 150-158 karakter, kalimat kunci di depan. Sebaliknya `/menu`, `/galeri`, `/kabar` 132-145, aman.

**M3. lastmod sitemap palsu seragam.** Semua 36 URL berisi `2026-09-30T03:01:36.919Z` (diukur: 1 nilai unik). Sinyal ini diabaikan Google bila tidak akurat, termasuk tanggal 2 bulan lalu. Fix: pakai `updatedAt` nyata per konten (artikel dari `dateModified`, landing dari tanggal edit/commit), jangan `new Date()` saat build.

**M4. /tentang tidak punya entitas orang/AboutPage.** Tipe JSON-LD hanya `FoodEstablishment, WebSite, ContactPoint, ...` (diukur: tidak ada `Person`, `AboutPage`; kata "Person" tidak ada di HTML). Commit sebelumnya menyebut anggota tim terbaca mesin; di sisi schema tidak terbukti. Fix: `AboutPage` + `Person` (`founder`/`employee`, `worksFor: #organization`) memakai nama yang memang tampil di halaman. Jangan mengarang jabatan.

**M5. Gambar Article dari Unsplash hotlink.** `image` di JSON-LD artikel = `images.unsplash.com/...` (diukur). Bergantung pihak ketiga, dan foto stok bertentangan dengan prinsip "pelanggan sebagai sorotan". Fix: pakai foto sendiri di domain sendiri, minimal 1200 px lebar. Skema artikel juga masih `author` = organisasi (bukan `Person`), dan `datePublished` 30 Sep 2026 sama persis dengan `dateModified` pada ketiganya (indikasi diisi massal, bukan tanggal terbit asli).

**M6. Ada banyak LCP-risk di beranda (perkiraan, belum diukur).** Beranda 95 gambar, 87 `loading="lazy"`, hanya 1 `fetchPriority`; H1 dirender `opacity:0; translateY(30px)` pada HTML server (diukur), yaitu teks LCP tidak terlihat sampai hidrasi JS selesai. Audit lama mencatat LCP seluler 4,2 dtk sebelum ISR; perlu ukur ulang. Fix: H1 hero render terlihat dari server (animasi hanya transform, tanpa `opacity:0` awal) atau pastikan LCP berupa gambar dengan `priority`.

## LOW
- **L1. `/index` dan `/en/index` bisa diakses 200** (diukur), ditautkan dari toggle bahasa "ID". Canonical mengarah ke beranda sehingga tidak berbahaya, tapi menambah halaman duplikat dan 1 tautan internal yang tidak kanonis. Fix: toggle ID arahkan ke `/`; redirect `/index` -> `/`.
- **L2. Header redirect berupa 308**, bukan 301; Google memperlakukan sama. Tidak perlu tindakan.
- **L3. Satu tautan `https://www.tiskacatering.com` di body beranda** (kena redirect 308). Ganti ke apex.
- **L4. Query string** `/area/jakarta?utm=x` = 200 dan canonical diharapkan bersih; tidak diverifikasi isi canonical-nya. Cek cepat.
- **L5. `llms.txt` ada dan akurat**; robots.txt hanya Allow semua + Disallow /admin, /api + Sitemap. Tidak ada aturan khusus crawler AI (itu pilihan kebijakan, bukan cacat). Sitemap tidak memuat `xhtml:link` x-default (hanya id/en), sementara tag halaman punya x-default; sebaiknya disamakan.
- **L6. CSP belum ada** (keputusan sadar di audit lama; tetap opsi `Report-Only`).

## Tautan internal (diukur, id dan en dihitung terpisah)
Beranda 19, semua landing/area/tentang/menu/galeri/kabar-index 17-18 (hampir semuanya dari nav+footer). Artikel 4. Yatim (orphan): tidak ada, semua 36 URL punya >=4 inlink. Tidak ditemukan tautan internal ke URL di luar sitemap selain `/index`, `/en/index`, dan PDF.

## Tidak diperiksa
PSI/CWV (kuota 429), data lapangan CrUX, ukuran byte tiap gambar (hanya alt dan jumlah), validasi Rich Results Test resmi (hanya parsing JSON + @id).

Berkas kerja: /private/tmp/claude-501/s/870269575099/scratchpad/w (hasil crawl r.json).
