# 06 — Asset Inventory

Daftar aset visual: yang sudah ada, dan yang masih perlu dikumpulkan Muhamad. **Foto adalah faktor #1 "feel mahal"** — prioritaskan ini.

---

## Status Singkat

| Aset | Status | Aksi |
|---|---|---|
| Logo Tiska (horizontal & vertikal) | ✅ `public/logo-tiska.webp` + favicon/apple-icon/OG dibuat lewat `app/icon.tsx`, `app/apple-icon.tsx`, `app/opengraph-image.tsx` | Versi SVG resmi tetap lebih baik kalau desainer punya |
| Foto asli Tiska | ✅ Selesai 4 Des 2026. Dari Drive "001. TISKA EVENTS": galeri 16 foto (`public/galeri`), hero, CTA, Sejarah 1990/2017/2019/2024, Layanan Wedding/Private/Corporate/Fine Dining, menu Indonesian, 2 banner carousel (`public/images/foto`). Menu Mediterranean & Peranakan = generate Magnific (tidak ada di Drive). Slot lain diganti Rama via /admin/foto. 14 halaman layanan & area (+ versi EN) masing-masing punya 1 foto asli di bawah judul: diatur di `lib/landing.ts` → `foto` (bukan /admin/foto; jangan pakai foto stok/Wikimedia di situ). Halaman publik 0 foto stok (kecuali /open-table, acara lampau & noindex) | Ganti lewat /admin/foto kalau ada foto acara yang lebih bagus |
| Logo klien (BCA, BMW, dll) | ✅ 24 logo di `public/logos/klien` (mayoritas SVG Wikimedia). Dicek 4 Des 2026 di layar 2x: semua tajam. Codashop satu-satunya versi satu warna; WCS terkonfirmasi Wildlife Conservation Society (ada di database pelanggan Tiska) | Ganti Codashop kalau dapat logo berwarna resmi |
| Foto figur publik (testimoni) | ⚠️ Hak pakai perlu dipastikan | Konfirmasi izin/sumber |

---

## Logo

- **Logo Tiska** — bingkai berlian ornamental mint + monogram "T" emas + teks "TISKA catering service".
  - Versi prototipe: PNG transparan (sudah diproses dari background hitam).
  - **Ideal:** minta file **SVG** atau **PNG transparan resolusi tinggi** dari Muhamad (ada di Google Drive "LOGO TISKA").
  - Butuh: versi horizontal (nav/footer) + versi monogram/vertikal (hero accent, favicon).
- **Favicon** — turunkan dari monogram "T". Sediakan 32px, 180px (apple-touch), dan SVG.

## Foto Tiska — Checklist Kurasi

Sumber: Google Drive folder "04. APRIL" + foto di company profile PDF. Pilih yang **resolusi tinggi, terang, komposisi bagus**. Hindari foto buram/gelap/snapshot HP seadanya.

**Yang dibutuhkan per section:**

- [ ] **Hero (1–2 foto sinematik)** — momen perayaan/pernikahan yang megah & hangat, atau buffet mewah. Landscape, resolusi besar (min 2000px lebar).
- [ ] **Profil (2 foto)** — momen pelanggan menikmati acara; suasana hangat.
- [ ] **Sejarah (1 foto latar)** — bisa foto suasana dapur/tim/heritage, untuk latar pinned scrollytelling.
- [ ] **Layanan (4 foto)** — masing-masing untuk: Wedding/Private, Corporate, Buffet/Foodstall, Retail/Lunch Box.
- [ ] **Menu (6+ foto makanan close-up)** — Indonesian (tumpeng, sate, dll), Asian (dimsum, pho), Western (grill, pasta), Hampers. Foto makanan harus menggugah & tajam.
- [ ] **CTA (1 foto)** — hampers/buffet indah untuk latar penutup.
- [ ] **Galeri (8–15 foto)** — campuran terbaik: pernikahan, korporat, buffet, hampers, tim.

**Total target: ~20–30 foto terkurasi.** Lebih baik 20 foto bagus daripada 100 foto biasa.

**Tips kurasi:** pilih foto dengan manusia & suasana (bukan cuma piring kosong) untuk hero/profil — itu yang bikin "mahal" seperti referensi Lucci. Foto makanan close-up untuk section menu.

## Logo Klien

Untuk section "Klien". Saat ini hanya nama teks (placeholder). Untuk versi final yang "wah", butuh **file logo resmi**:

- [ ] Kumpulkan logo: BCA, BRI, Mandiri, Bank Indonesia, OCBC, DBS, Bank Raya, Royal Enfield, Pocari Sweat, AQUA, BMW, Philips, Schneider, Coca-Cola, PLN, Codashop, Telkom, Indosat, Astra, Ecolab, Acer, XL Axiata, Pertamina, WCS.
- Format ideal: SVG atau PNG transparan, monokrom/grayscale agar seragam elegan di latar.
- Sumber: kemungkinan ada di file desain company profile Tiska (yang membuat PDF). Minta ke desainer/Muhamad.
- **Catatan hak merek:** menampilkan logo klien sebagai bukti kerja sama umumnya wajar untuk portofolio B2B, tapi pastikan tidak ada keberatan dari klien terkait. Tampilkan dengan hormat (grayscale seragam, tidak diubah bentuk).

## Foto Testimoni (Figur Publik)

- Testimoni Teuku Wisnu & Shireen Sungkar disebut di company profile.
- **Jika ingin menampilkan foto/nama mereka:** pastikan ada izin/dasar yang sah (mereka memang klien & memberi testimoni). Jangan mengarang kutipan baru.
- Aman: tampilkan nama + kutipan asli/dipoles tanpa foto, atau dengan foto dari acara mereka di Tiska bila ada izin.

## Item TBD (perlu konfirmasi Muhamad)

> Sudah diputuskan (lihat CLAUDE.md): CTA → WhatsApp 0813-8310-8103 (Ida Raodah); kedua email tampil; sosmed @tiskacatering / facebook.com/tiskacatering / @tiska.catering; email @tiskacatering.com aktif (Google Workspace, jangan sentuh MX/TXT). Yang masih terbuka: testimoni tambahan (Slank, Eagle).

- [ ] CTA utama mengarah ke mana? (default asumsi: WhatsApp 0877-8900-0968 Rakhma)
- [ ] Email mana yang dipakai publik? (catering.tiska@gmail.com vs mktg@tiskacatering.com)
- [ ] Akun sosial media aktif? (Instagram handle, Facebook, dll)
- [ ] Testimoni klien tambahan (Slank, Eagle disebut di situs lama)?
- [ ] Apakah email @tiskacatering.com aktif? (penting untuk keputusan DNS — jangan rusak MX record)

## Antrean gambar Magnific (izin Rama 4 Des 2026: Claude boleh generate sendiri)

Jalur sama dengan Studio Konten & Atapura: konektor `magnific` di `.mcp.json` (https://mcp.magnific.com, login akun Magnific Rama).
Konektor baru aktif di sesi Claude berikutnya (reload window → setujui server `magnific`). Catat saldo kredit sebelum & sesudah.

Dua slot menu yang tidak punya foto asli di Drive. Hidangan diambil dari pricelist Tiska (Tiska Ops `data/pricelist-teks`).
Satu gambar dipakai untuk tile tinggi beranda (`menuRingkas`, ±4:5) dan pita lebar `/menu` (`menuKategori`, ±3,7:1) →
generate 3:2 ≥2400×1600, hidangan di tengah dengan ruang kosong di semua sisi. Pasang ke `lib/images.ts` (kedua map) sebagai
`/images/foto/menu-mediterranean.jpg` & `/images/foto/menu-peranakan.jpg`.

1. **Mediterranean** — chicken kabob di atas nasi pilaf, roti pita, saus cocol (prompt: kebab skewers on saffron rice pilaf,
   torn pita, garlic dip, hummus with olive oil & paprika, parsley, lemon; centered, 45°, dark walnut table, cream linen #F6F1E7,
   brass accent #C4A05A, soft window light from left into deep shadow #0E0D0A, 85mm f/4, warm slightly desaturated grade).
2. **Peranakan (Nyonya)** — mie kari ayam di mangkuk porselen Peranakan pastel pink & hijau giok, telur rebus, tahu pong,
   tauge, sambal & jeruk limau di samping; komposisi & cahaya sama.

Negative: text, letters, logo, watermark, brand labels, hands, people, floating cutlery, plastic-looking food, oversaturated,
cartoon, CGI look, stock photo look, cluttered background, fake steam, merged skewers, deformed bread, cut-off bowls.
Setelah generate: cek tekstur dari dekat (crop 100%), tolak yang terlihat AI/plastik, ulang maks 2 kali per slot.

**Status: SELESAI 4 Des 2026.** Kedua gambar sudah terpasang di `lib/images.ts`. 4 gambar dibuat (2 varian per slot, 135 kredit/gambar),
yang dipakai varian B untuk keduanya. Kredit: 21.975 → 21.435 (terpakai 540).
Mediterranean: https://www.magnific.com/app/creation/gOCoyMiSXO · Peranakan: https://www.magnific.com/app/creation/rgtDScAxtc
(varian yang tidak dipakai: bxXcjZ85Y2, cpOLeKP0eP). Kalau nanti ada foto asli hidangan ini dari acara Tiska, ganti lewat /admin/foto.
