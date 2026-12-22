# HANDOVER — Tiska Catering Website

Terakhir diperbarui: **Selasa, 22 Des 2026** (sesi musim Ramadan/Lebaran/Imlek). Baca ini dulu, lalu `git log --oneline -20`.

## Posisi sekarang

- Situs live di https://tiskacatering.com (Next.js 16, deploy = `git push` → GitHub Actions → Vercel; detail di memori `deploy`).
- **43 artikel panduan** di `content/panduan/` (pengecek: `npm run cek-panduan`; aturan & jadwal: `docs/09-artikel-seo-geo.md`).
- **5 halaman layanan + 10 halaman area** di `lib/landing.ts`. Layanan: katering korporat, katering pernikahan, acara privat, tumpeng & hampers, dan **catering buka puasa**
  (`/layanan/catering-buka-puasa`, EN `/en/services/iftar-catering`, tayang 22 Des).
- Riset musim aktif: `docs/riset/2026-12-22-ramadan-lebaran-imlek.md` — bagian "Status" di bawahnya = log apa yang sudah tayang.

## Selesai 22 Des 2026

- 7 artikel musiman baru (menu Imlek halal kantor, RAB bukber + template Excel, iftar adalah, menu halal bihalal keluarga besar,
  menu open house Lebaran, nasi kebuli untuk berapa orang, takjil box) + 5 artikel lama dipanen (hampers Lebaran, halal bihalal kantor,
  bukber kantor, hampers Imlek, istilah katering).
- Koreksi PB1 & service charge mengikuti S&K Tiska Ops (Bogor termasuk, Jabodetabek terpisah).
- Halaman layanan **catering buka puasa** (ID + EN), otomatis masuk /layanan, footer, sitemap, semua halaman area, llms.txt.
- **Google Business Profile**: 8 postingan musiman (`docs/gbp/2027-imlek-ramadan-lebaran.md` + `docs/gbp/foto/`).
  #1 hampers Imlek sudah tayang; #2–#8 **terjadwal di GBP** tiap Senin 08.00 (11, 18, 25 Jan · 1, 15, 22 Feb · 1 Mar 2027).
- **Bing Webmaster**: ternyata sudah terdaftar sejak 15 Jun 2026. Sitemap dikirim ulang (91 URL). AI Performance 10–20 Des:
  46 kutipan Copilot, terbanyak pajak-catering-perusahaan, rab-konsumsi-rapat, pencatatan-biaya-konsumsi-rapat.
- **Tautan Tetra ↔ Tiska**: 4 pasang artikel saling menaut (halal bihalal kantor & keluarga, Imlek kantor, bukber). Jangan ditambah massal.

## Menunggu Rama (bukan kode)

- [ ] **Search Console → Minta pengindeksan** (jatah ±11/hari): `/layanan/catering-buka-puasa` dulu, lalu `/en/services/iftar-catering`,
      7 artikel baru 22 Des, 5 artikel yang dipanen. Cara lewat Chrome: memori `gsc-lewat-chrome`.
- [ ] **Senin 11 Jan 2027**: cek postingan GBP #2 berstatus *Published* (dan jamnya sekitar 08.00 WIB). Kalau "Not approved" → perbaiki teks.
- [ ] **PDF pricelist 01/02/04** di Tiska Ops masih menulis "++" padahal S&K bilang sudah termasuk PB1 — update di Ops.
- [ ] **GBP profil**: nomor telepon masih kosong (Google menyarankan "Add your phone number"); jam operasional pernah salah "Open 24 hours".
- [ ] Foto slot **menu-hampers** di situs (admin → foto) adalah hampers **Natal** — ganti setelah Natal dengan foto hampers Lebaran
      (Drive `009. HAMPERS/Hampers 17 April 23'`, mis. P1060618).
- [ ] Keputusan bisnis: daftar **e-order BPPBJ DKI** (jalur pengadaan Pemprov, muncul di halaman 1 "takjil box").

## Perlu dirawat tiap tahun

- FAQ "kapan memesan" di `catering-buka-puasa` (Ramadan 2027 ±8–9 Feb) dan tanggal di artikel musiman → ganti dari SKB 3 Menteri baru.
- Judul `hampers-imlek-perusahaan` memuat tahun — ganti tiap tahun.
- Draf GBP tahun depan: salin `docs/gbp/2027-…`, ganti tanggal.

## Kandidat berikutnya (belum diminta Rama)

- Freebie Excel porsi halal bihalal (artikel menu-halal-bihalal-keluarga-besar sementara menaut ke menghitung-porsi-prasmanan).
- Pantau AI Performance Bing bulanan: artikel Ramadan belum dikutip; artikel biaya/pajak konsumsi kantor paling sering dikutip.

## Catatan teknis

- Desktop 1230 px: satu elemen SPAN melebar di halaman layanan (juga di katering-korporat) — komponen lama, belum diperbaiki.
- Verifikasi standar: `npx tsc --noEmit` → `npm run cek-panduan` → `rtk proxy npx next build` (55 halaman) → push → `gh run watch` →
  curl halaman live → IndexNow (kunci di memori/riset).
- `AGENTS.md` yang untracked bukan milik sesi ini — jangan di-stage.
