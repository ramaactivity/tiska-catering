# 09 — Panduan Acara (artikel SEO & GEO) + jadwal tayang otomatis

Dibangun 4 Des 2026. Pola diadaptasi dari Atapura (website + Ops), disesuaikan untuk Tiska.
Riset pendukung: `docs/riset/2026-12-serp-kompetitor.md`, `docs/riset/2026-12-audit-teknis.md`,
`docs/riset/2026-12-audit-geo-konten-persona.md`.

## Cara kerja

| Bagian | Di mana |
|---|---|
| Artikel (satu file per artikel) | `content/panduan/<slug>.ts`, didaftarkan di `content/panduan/index.ts` |
| Tipe + aturan tayang | `lib/panduan/types.ts` (`keadaanPanduan`: ditahan / tayang / terjadwal, tanggal WIB) |
| Mesin (baca, render markdown, daftar ditahan) | `lib/panduan/index.ts` |
| Halaman | `/panduan` dan `/panduan/<slug>` (`components/pages/Panduan.tsx`), ISR 1 jam |
| Tayang otomatis | Artikel ber-`terbit` hari ini/lampau langsung tampil (filter saat render). Cron Vercel `/api/cron/panduan` 00.05 WIB me-revalidate halaman, sitemap, llms.txt, lalu ping IndexNow (Bing/Yandex) untuk artikel yang terbit hari itu. Tidak perlu build ulang. |
| Rem darurat | Supabase Storage `panduan/ditahan.json`. Diatur dari Tiska Ops → Website → Artikel website (tombol Tahan/Lanjutkan), lewat `/api/panduan` dengan header `x-ops-secret` = env `OPS_SECRET` (nilai sama dengan `WEBSITE_OPS_SECRET` di Tiska Ops). |
| Cek kualitas | `npm run cek-panduan` — wajib hijau sebelum commit artikel |
| Data terstruktur | Article + BreadcrumbList + FAQPage (JSON-LD), penulis = Tim Tiska Catering (Organization) |
| Untuk mesin AI | Artikel tayang otomatis masuk `/llms.txt` (route dinamis) dan `/sitemap.xml` |

## Format artikel (answer-first, agar dikutip Google AI Overview / ChatGPT)

- `jawaban`: 35–75 kata, menjawab pertanyaan utama langsung, memuat kata kunci utuh. Tampil sebagai kotak "Jawaban singkat".
- `isi`: ≥ 800 kata, ≥ 3 H2 (sebagian besar berbentuk pertanyaan), tabel ≤ 4 kolom, ≥ 3 tautan internal termasuk ≥ 1 halaman layanan/area.
- `faq`: ≥ 3 tanya-jawab (jadi FAQPage).
- Hanya fakta Tiska yang sudah tertulis di situs atau S&K resmi. Dilarang: harga/Rp, "terbaik/termurah/dijamin/pasti", nama pesaing, klise AI, HPP/margin. Daftar lengkap di `scripts/cek-panduan.ts`.
- Tautan ke panduan lain hanya ke artikel yang `terbit`-nya lebih awal (cek otomatis).

### Fakta yang boleh dipakai (sumber: lib/content.ts + S&K Tiska Ops)

Berdiri 1980 · tiga generasi · dapur pusat Jl. Julang 1 No. 3 Tanah Sereal Bogor ±1.000 m² · Halal Indonesia + HACCP ·
800+ menu · 2.500+ tamu/hari · 50+ personel/hari · kirim 1–2 jam ke Jakarta · minimum 25 pax (20 untuk acara intim) ·
konfirmasi H-30 / H-14 / H-3 · test food bisa diantar ke rumah/kantor · perubahan porsi/menu prasmanan H-5 jam kantor ·
nasi box H-2 · waktu/agenda H-3 · tambahan porsi min 10% · makanan aman 4 jam sejak disajikan · set menu 1 pramusaji per meja 5–6 ·
layanan standar 6 jam (1 persiapan + 4 penyajian + 1 penutupan) · prasmanan < 500 porsi = satu titik ·
umumnya DP 50% H-30, lunas H-14 · instansi pemerintah boleh bayar setelah acara (invoice/faktur + kwitansi bermaterai) · rekanan Puri Begawan.

**Belum boleh ditulis sampai Rama konfirmasi:** menu adat Sunda spesifik (kata "Sunda" belum ada di situs), hampers Imlek/Natal, klaim gluten-free/alergen, nomor sertifikat halal/HACCP, biaya test food.

## Jadwal (Selasa & Jumat)

| Terbit | Judul / kata kunci | Kategori | Status |
|---|---|---|---|
| Jum 4 Des 2026 | Syarat catering perusahaan (daftar periksa vendor HR & GA) | Korporat | ✅ tayang |
| Sel 8 Des | Menu coffee break rapat (jam, porsi, susunan) | Korporat | ✅ terjadwal |
| Jum 11 Des | Test food catering pernikahan | Pernikahan | ✅ terjadwal |
| Sel 15 Des | Cara menghitung porsi prasmanan 100–1.000 tamu | Perencanaan | ✅ terjadwal |
| Jum 18 Des | Menu catering harian kantor (susunan, rotasi, pengiriman) | Korporat | ✅ terjadwal |
| Sel 22 Des | Beda prasmanan dan gubukan, dan kapan memilih set menu | Perencanaan | ✅ terjadwal |
| Jum 25 Des | Menu catering lamaran (jamuan dua keluarga) | Pernikahan | ✅ terjadwal |
| Sel 29 Des | Cara cek catering halal (sertifikat, bahan rawan, halal vs HACCP) | Korporat | ✅ terjadwal |
| Sel 5 Jan 2027 | Hampers Lebaran untuk relasi bisnis (tenggat, etika, kirim banyak alamat) | Tumpeng & Hampers | ⏳ butuh detail hampers Ramadan dari Rama |
| Jum 8 Jan | Buka puasa bersama kantor: rundown & menu | Korporat | ⏳ |
| Sel 12 Jan | Tumpeng syukuran kantor: makna, ukuran, susunan lauk | Tumpeng & Hampers | ⏳ |
| Jum 15 Jan | Catering family gathering perusahaan | Korporat | ⏳ |
| Sel 19 Jan | Nasi box rapat: aturan praktis agar tetap enak saat dibuka | Korporat | ⏳ |
| Jum 22 Jan | Konsumsi seminar & pelatihan sehari penuh | Korporat | ⏳ |
| Sel 26 Jan | Menu pernikahan adat Sunda per prosesi | Pernikahan | ⏳ butuh konfirmasi Rama |
| Jum 29 Jan | Intimate wedding 50–100 tamu: format & menu | Pernikahan | ⏳ |
| Feb 2027 | Live cooking station · koordinasi katering dengan pengelola gedung · daftar periksa H-7 acara · menu syukuran rumah baru | campuran | ⏳ |

Kalender musim: Imlek 6 Feb 2027, Ramadan mulai ±8 Feb 2027, Idulfitri ±10–11 Mar 2027 → artikel hampers & bukber harus tayang awal Januari.

Kata kunci komersial lokal ("catering kantor jakarta selatan", "catering pernikahan bogor") **bukan** untuk artikel — itu tugas halaman `/layanan/*`, `/area/*`, dan Google Business Profile.

Catatan jadwal: Jumat 1 Jan 2027 libur Tahun Baru — slot dilewati, lanjut Selasa 5 Jan.

## Halaman wilayah Jakarta (4 Des 2026)

Permintaan Rama "halaman per area cakupan". Ditambahkan 5 halaman di `lib/landing.ts` (array `areas`, field `induk: "jakarta"`
untuk breadcrumb Beranda › Jakarta › Jakarta Selatan): `/area/jakarta-selatan`, `/area/jakarta-pusat`, `/area/jakarta-timur`,
`/area/jakarta-utara`, `/area/jakarta-barat` + versi EN (`/en/areas/south-jakarta`, dst.). Otomatis masuk sitemap, footer,
tautan "Area layanan", llms.txt, dan daftar tautan sah `cek-panduan`. Kata kuncinya ikut dipantau di Tiska Ops.

Aturan isi: tiap halaman wajib punya sudut khas wilayahnya (Jaksel = gedung kantor & rumah; Jakpus = instansi & protokol;
Jaktim = paling dekat dari dapur, kawasan industri, katering harian; Jakut = lokasi jauh & venue terbuka; Jakbar = acara di rumah).
Jangan menambah halaman wilayah yang isinya hanya nama kota diganti — Google menganggapnya doorway page. Belum boleh mengklaim
venue/klien spesifik per wilayah tanpa data dari Rama. Kandidat berikutnya bila Rama mau: Cibubur, Bekasi & Depok dipecah, Tangerang Kota.

## Cara menambah artikel

1. Tulis `content/panduan/<slug>.ts` (salin artikel yang ada sebagai pola), `import` pakai ekstensi `.ts` dan path relatif (skrip cek jalan dengan Node langsung).
2. Daftarkan di `content/panduan/index.ts`.
3. `npm run cek-panduan` → hijau. `npx tsc --noEmit` → hijau.
4. Commit + push. Artikel tampil sendiri pada tanggal `terbit` (WIB). Kata kuncinya otomatis ikut dipantau di Tiska Ops → SEO & GEO.

## Keputusan (4 Des 2026, diambil mandiri saat Rama AFK — boleh dikoreksi)

1. Artikel di `/panduan`, bahasa Indonesia saja dulu; tombol EN di halaman panduan diarahkan ke beranda EN.
2. Artikel disimpan sebagai file di repo (bukan editor admin) agar lolos cek kualitas otomatis sebelum tayang; jadwal pakai filter tanggal saat render + cron harian, tanpa build ulang.
3. Daftar "ditahan" di Supabase Storage supaya Ops bisa menahan artikel tanpa deploy.
4. `/kabar/<slug>` & `/en/news/<slug>` kini di-cache (ISR) — sebelumnya selalu dirender ulang (no-store), temuan audit teknis.
5. Footer menambah tautan Kabar & Panduan Acara (artikel sebelumnya tidak punya tautan internal dari seluruh situs).
6. `public/llms.txt` diganti route dinamis `app/llms.txt/route.ts` supaya daftar panduan ikut bertambah sendiri.
