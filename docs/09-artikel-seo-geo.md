# 09 — Panduan Acara (artikel SEO & GEO) + jadwal tayang otomatis

Dibangun 4 Des 2026. Pola diadaptasi dari Atapura (website + Ops), disesuaikan untuk Tiska.
Riset pendukung: `docs/riset/2026-12-serp-kompetitor.md`, `docs/riset/2026-12-audit-teknis.md`,
`docs/riset/2026-12-audit-geo-konten-persona.md`.
Riset 15 Des 2026 (data Search Console + Trends + halaman 1 google.co.id, metode Atapura & Tetra): `docs/riset/2026-12-15-keyword-menang.md` — antrean artikel berikutnya ada di §7 file itu.
Riset musim Ramadan, Lebaran & Imlek 22 Des 2026 (metode Tetra; data Drive, GSC, Trends, autocomplete, SerpApi): `docs/riset/2026-12-22-ramadan-lebaran-imlek.md` — antrean musim ada di §7, semua harus tayang paling lambat ±10 Jan 2027.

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

Rama (4 Des 2026): minimal pesanan, ketentuan, dan detail produk dibaca sendiri dari Tiska Ops — `data/syarat.json` (S&K) dan `data/pricelist-teks/*.txt` (pricelist 2026) di repo tiska-ops — jangan ditanyakan ke Rama. Harga tetap tidak ditulis di artikel.

Berdiri 1980 · tiga generasi · dapur pusat Jl. Julang 1 No. 3 Tanah Sereal Bogor ±1.000 m² · Halal Indonesia + HACCP ·
800+ menu · 2.500+ tamu/hari · 50+ personel/hari · kirim 1–2 jam ke Jakarta · minimum 25 pax (20 untuk acara intim) ·
konfirmasi H-30 / H-14 / H-3 · test food bisa diantar ke rumah/kantor · perubahan porsi/menu prasmanan H-5 jam kantor ·
nasi box H-2 · waktu/agenda H-3 · tambahan porsi min 10% · makanan aman 4 jam sejak disajikan · set menu 1 pramusaji per meja 5–6 ·
layanan standar 6 jam (1 persiapan + 4 penyajian + 1 penutupan) · prasmanan < 500 porsi = satu titik ·
umumnya DP 50% H-30, lunas H-14 · instansi pemerintah boleh bayar setelah acara (invoice/faktur + kwitansi bermaterai) · rekanan Puri Begawan.

**Belum boleh ditulis sampai Rama konfirmasi:** menu adat Sunda spesifik (kata "Sunda" belum ada di situs), klaim gluten-free/alergen, nomor sertifikat halal/HACCP, biaya test food. (Hampers Natal/akhir tahun boleh sejak 4 Des 2026 — Rama minta artikel Natal; fakta dari pricelist Tiska Ops no. 08 Artisan Holiday Hampers 2025.)

## Jadwal (Selasa & Jumat)

| Terbit | Judul / kata kunci | Kategori | Status |
|---|---|---|---|
| Jum 4 Des 2026 | **Peluncuran 10 artikel sekaligus** (permintaan Rama "Desember posting banyak dulu, minimal 10"): syarat catering perusahaan · menu coffee break rapat · test food catering pernikahan · menghitung porsi prasmanan · menu catering harian kantor · beda prasmanan dan gubukan · menu catering lamaran · cara cek catering halal · nasi box rapat · tumpeng syukuran kantor | campuran | ✅ tayang |
| Sel 8 Des | Konsumsi seminar & pelatihan sehari penuh | Korporat | ✅ tayang |
| Sel 15 Des | Catering family gathering perusahaan | Korporat | ✅ tayang |
| Sel 22 Des | Catering intimate wedding 50–100 tamu | Pernikahan | ✅ terjadwal |
| ~~Sel 29 Des~~ → Sel 15 Des | Buka puasa bersama kantor (rundown, takjil, menu) | Korporat | ✅ tayang |
| Jum 4 Des 2026 | **Batch korporat, 6 artikel tayang** (Rama: "posting minimal 5 artikel lagi"): memilih catering kantor jakarta · membandingkan penawaran catering · pajak catering perusahaan · kontrak catering perusahaan · jamuan tamu kantor · catering gala dinner perusahaan | Korporat | ✅ tayang |
| ~~Sel 19 Jan 2027~~ → Sel 15 Des | Menu catering halal bihalal kantor | Korporat | ✅ tayang |
| ~~Sel 5 Jan 2027~~ → Sel 15 Des | Hampers Lebaran perusahaan (fakta dari pricelist Tiska Ops no. 10 & 11: katalog Ramadan + Sedandang) | Tumpeng & Hampers | ✅ tayang |
| Jum 4 Des 2026 | **Batch korporat ke-2, 6 artikel tayang** (Rama: "posting artikel lagi yang korporat"): konsumsi rapat kerja (paket meeting full/half day, pricelist no. 12) · snack box rapat · catering peresmian kantor (Zeelandia, BMW) · catering acara instansi pemerintah (SBM Kemenkeu, tanpa angka) · pencatatan biaya konsumsi rapat (PMK 66/2023 via DDTC, SE-27/1986 via Ortax) · catering event outdoor skala besar (studi kasus SRC Lido) | Korporat | ✅ tayang |
| Jum 4 Des 2026 | **Natal** (Rama: "sebentar lagi natal dan ramadan"): hampers Natal perusahaan (Tumpeng & Hampers) · catering perayaan Natal kantor (Korporat) — tayang langsung karena Natal tinggal 3 minggu | campuran | ✅ tayang |
| Sel 15 Des 2026 | **RAB konsumsi rapat** + template Excel gratis (`public/unduh/template-rab-konsumsi-rapat-tiska.xlsx`, dibuat ulang lewat `python3 scripts/buat-template-unduhan.py`; tanpa angka harga, rumus diuji dengan pustaka `formulas`). Pagu SBM: TA 2026 = PMK 32/2025, TA 2027 = PMK 54/2026. Tautan `/unduh/<file>` sekarang diterima `cek-panduan` asal filenya ada | Korporat | ✅ tayang |
| Sel 15 Des 2026 | **Imlek & Ramadan dipercepat** (Rama 15 Des: "imlek dan ramadan gua izinkan harus segera di proses"): hampers Imlek perusahaan (pricelist 17, sampul foto jamuan Imlek dari Drive 2025) tayang; 4 artikel Ramadan yang terjadwal 29 Des–19 Jan ditayangkan hari ini supaya sempat diindeks sebelum musim (Imlek 6 Feb, cuti bersama 5 Feb; Ramadan ±8 Feb 2027) | campuran | ✅ tayang |
| Sel 15 Des 2026 | **Kamus istilah catering** (katering vs catering — KBBI: katering = jasa boga, "catering" tidak tercatat; pax, penyajian, peralatan, biaya) — halaman rujukan untuk dikutip AI, menaut ke artikel per istilah. Sampul foto CIFOR BBQ dari Drive | Perencanaan | ✅ tayang |
| Sel 15 Des 2026 | **Tumpeng untuk berapa orang** (ukuran tumpeng 5–40 orang dari pricelist 06, tabel 10/20/30/50/100 orang, tampah 30/48/56 cm dari bahan.csv, tampah kue ±3 potong/orang). Halaman 1 Google lemah (Shopee/Tokopedia/FB/TikTok). Sampul: tumpeng nasi kuning dari Drive "010. ANEKA TUMPENG / 12 MAY" (P1090039). Ikut dikoreksi: klaim "harga Tiska sudah termasuk PB1" dipersempit ke paket prasmanan/box (tumpeng & tampahan: PB1 + ongkir terpisah, S&K pricelist 06) | Tumpeng & Hampers | ✅ tayang |
| Sel 15 Des 2026 | **Nasi box rapat diperbarui** (artikel 4 Des): judul baru + H2 "Nasi box isinya apa saja?" (paket Basic/Preferred/Premium, pricelist 04), "Nasi box ukuran berapa?" (20×20×8 & 30×20×8 cm, bahan.csv), "Nasi box tahan berapa lama?" (4 jam, S&K box), 3 FAQ, PB1 → "sudah termasuk", `diperbarui` 15 Des | Korporat | ✅ tayang |
| Sel 15 Des 2026 | **Coffee break diperbarui** (artikel 4 Des): judul "Coffee Break Artinya Apa? Jam, Porsi, dan Menu Coffee Break Rapat", H2 arti coffee break (rehat kopi, paket rapat Tiska 3 kudapan + kopi & teh per sesi) dan "Coffee break biasanya jam berapa?", 2 FAQ, `diperbarui` 15 Des | Korporat | ✅ tayang |
| Sel 15 Des 2026 | **Menu catering syukuran** (rumah baru, 4 bulanan/ngapati, 7 bulanan/mitoni, khitanan, pengajian): menu prasmanan Indonesia dari pricelist 02, gubukan dari pricelist 16, S&K box/buffet; kategori pertama "Acara Keluarga". Sampul foto tumpeng + tampah urap pengajian rumahan dari Drive | Acara Keluarga | ✅ tayang |
| Sel 15 Des 2026 | **Tautan artikel lama → artikel baru**: tumpeng syukuran & peresmian kantor → tumpeng untuk berapa orang; hampers Natal → hampers Imlek; membandingkan penawaran → kamus istilah + RAB; instansi pemerintah & pencatatan biaya → RAB. Tanpa `diperbarui` (hanya tautan, isi tidak berubah) | campuran | ✅ tayang |
| Sel 15 Des 2026 | **Snack box rapat diperbarui** (artikel lama 4 Des): judul baru + H2 "Apa contoh snack berat untuk rapat?" (pricelist 03) dan "Mana tulisan yang benar, snack box atau kotak kudapan?" (KBBI), `diperbarui: 2026-12-15`. `cek-panduan` kini mengizinkan artikel lama menaut ke artikel yang lebih baru **asal tujuannya sudah tayang**; tautan ke artikel yang belum tayang tetap ditolak | Korporat | ✅ tayang |
| Sel 22 Des 2026 | **RAB buka puasa bersama** + template Excel gratis (`public/unduh/template-rab-buka-puasa-bersama-tiska.xlsx`, `python3 scripts/buat-template-unduhan.py bukber`; rumus diuji dengan `formulas`: 100 karyawan + 30 tamu + 10 panitia + 5% = 147 porsi). Halaman 1 "rab bukber" = Scribd ×4. Harga ditulis netral (nett vs ++), tanpa klaim PB1 sudah termasuk — lihat catatan PB1 di riset 22 Des. Sampul: takjil bukber BMW Mar 2025 (FEEDS P1530773, tanpa logo) | Korporat | ✅ tayang |
| Sel 22 Des 2026 | **Menu Imlek halal untuk acara kantor** (makanan khas Imlek dan artinya, bahan non-halal yang diganti, contoh prasmanan dari Asian buffet pricelist 01 + stall Hainan/dimsum/Peranakan, waktu acara 2027: paling lambat Kam 4 Feb). Sampul: mangkuk mi jamuan Imlek Feb 2025 (P1500674). Antrean #1–#2 riset 22 Des dipercepat dari 5 Jan karena Imlek & Ramadan berimpit | Korporat | ✅ tayang |
| Sel 22 Des 2026 | **Iftar adalah** (arti iftar, beda iftar–takjil–bukber–sahur–ngabuburit, ejaan takjil baku per KBBI, happy iftar / iftar gathering, contoh menu iftar dari pricelist 09, iftar pertama 2027 ±8–9 Feb). Sampul: takjil kolang-kaling & pisang, bukber Indosat (Copy of P1530550). Tautan masuk dari buka-puasa-bersama-kantor. | Korporat | ✅ tayang |
| Sel 22 Des 2026 | **Menu halal bihalal keluarga besar** (prasmanan 100–300 orang: hidangan Lebaran, variasi non-santan dari pricelist 02 Bogor, stall lontong + kambing guling 1 ekor ≈ 50 porsi, hitungan porsi per keluarga inti, lansia & anak, rundown, Idulfitri 2027 ±10–11 Mar). Sampul: prasmanan di rumah, folder "Halal Bihalal (7 Januari 2024)" P1290426. Template Excel porsi belum dibuat. Tautan masuk dari halal-bihalal-kantor & menghitung-porsi-prasmanan. | Acara Keluarga | ✅ tayang |
| Sel 22 Des 2026 | **Menu open house Lebaran** (beda open house vs halal bihalal, hidangan Lebaran, menu selain opor dari katalog Ramadan pricelist 10, porsi untuk tamu bergelombang + dua gelombang sajian karena batas 4 jam Dinkes, format per jumlah tamu, Idulfitri 2027 ±10–11 Mar). Sampul: gerabah ketupat–labu siam–opor–sambal goreng printil–telur pindang, halal bihalal Indosat 2025 (P1540653). Tautan masuk dari menu-halal-bihalal-keluarga-besar. | Acara Keluarga | ✅ tayang |
| Sel 22 Des 2026 | **Nasi kebuli untuk berapa orang** (1 kg beras basmati → 6–8 / 10–12 / 12–16 porsi menurut cara saji, 1 kg nasi matang, tabel beras+daging 10–100 orang, kebuli vs mandhi vs briyani, paket 4–6/10–12/kendil 10 dari pricelist 10, stall pricelist 01/02, box PM-23 pricelist 04). Halaman 1 Google (SerpApi 22 Des) = TikTok, Shopee, YouTube, Cookpad, Facebook — tanpa artikel. Sampul: Drive 006 LUNCH BOX/Lunch Box Nasi Kebuli P1250947. Tautan masuk dari tumpeng-untuk-berapa-orang, hampers-lebaran-perusahaan, menu-open-house-lebaran. | Tumpeng & Hampers | ✅ tayang |
| Sel 22 Des 2026 | **Takjil box** (isi snack box takjil dari katalog 03/09/10, tingkat isi ringan/sedang/lengkap, karyawan vs dibagikan di jalan vs masjid/panti, jadwal kirim 1–2 jam sebelum magrib + aturan 4 jam, minimum 25 box/H-2/per titik). Dibingkai "snack box berisi takjil" — tidak ada produk bernama takjil box di pricelist. Sampul: snack box takjil Ramadan 2024 (Drive 006/001. MARCH 2024, P1330343). Tautan masuk dari iftar-adalah, snack-box-rapat, buka-puasa-anak-yatim-perusahaan | Korporat | ✅ tayang |
| ~~Jum 8 Jan 2027~~ → Sel 15 Des | Buka puasa bersama anak yatim (program CSR Ramadan) — menu iftar & stall dari pricelist no. 09, Sedandang no. 11 | Korporat | ✅ tayang |
| — | ~~Menu pernikahan adat Sunda per prosesi~~ — dibatalkan: pricelist/S&K Tiska Ops tidak memuat menu per prosesi adat Sunda. Pengganti yang datanya ada: hantaran lamaran (pricelist no. 05) | Pernikahan | ⏳ kandidat |

Kalender musim: Imlek 6 Feb 2027, Ramadan mulai ±8 Feb 2027, Idulfitri ±10–11 Mar 2027 → artikel hampers & bukber harus tayang awal Januari.

Kata kunci komersial lokal ("catering kantor jakarta selatan", "catering pernikahan bogor") **bukan** untuk artikel — itu tugas halaman `/layanan/*`, `/area/*`, dan Google Business Profile.

Catatan jadwal: Jumat 1 Jan 2027 libur Tahun Baru — slot dilewati.

## Batch korporat (4 Des 2026)

Rama: klien Tiska mayoritas korporat → artikel ditulis dari POV orang yang mencari katering di perusahaan
(HR, GA, sekretaris direksi, procurement, finance, panitia/EO internal). Riset kata kunci pakai Google autocomplete
(`suggestqueries.google.com`, hl=id gl=id). Sinyal yang muncul:

- Mencari vendor: catering kantor jakarta (+selatan/barat/pusat), catering corporate jakarta, vendor catering perusahaan,
  catering acara kantor, catering karyawan jakarta, catering prasmanan jakarta, catering premium jakarta.
- Finance/procurement: pph 23 catering (berapa persen, kode objek), pajak catering berapa persen, faktur pajak catering,
  konsumsi rapat kena pajak apa / masuk akun apa, kontrak / perjanjian kontrak catering.
- Jenis acara: jamuan tamu kantor, menu/set menu gala dinner, menu catering halal bihalal, menu rapat kerja, snack rapat.
- Ukuran: catering untuk 100 orang, 500 pax untuk berapa orang.
- Lokasi Jabodetabek: catering tangerang/bsd/serpong/bekasi/cikarang/depok/cibubur/sentul, catering ICE BSD, catering JCC.

Fakta pajak (dicek ke DDTC & Ortax, dikutip sebagai tautan di artikel pajak): katering bukan objek PPN (Pasal 4A UU PPN),
objek PBJT makanan/minuman UU HKPD (tarif maks 10%, per perda), PPh 23 2% dari bruto (PMK 141/2015), tanpa NPWP +100%.
Artikel pajak wajib tetap menyuruh pembaca konfirmasi ke tim pajaknya; jangan tulis tarif perda daerah tertentu.

Kandidat berikutnya (raker & snack box sudah tayang 4 Des): catering untuk 100 orang (hitungan) · hampers Imlek (Imlek 6 Feb 2027, pricelist no. 17 — tanya Rama dulu) ·
catering acara di gedung pertemuan Jabodetabek (tanpa mengklaim venue tertentu). Nama klien (Telkom, Indosat, BMW, Bank DBS, dll.
dari dokumentasi Drive) **boleh** disebut (izin Rama 4 Des 2026). Aturan: sebut hanya klien + jenis acara yang ada folder
dokumentasinya di Drive (mis. bukber Telkomsat/Indosat/BMW/WCS, halal bihalal Telkomsat/Indosat/Bank DBS, HUT Telkom GBK,
konferensi pers BMW, peresmian kantor Zeelandia, rapat internal AQUA, CIFOR); jangan mengarang testimoni atau klaim "langganan".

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
7. (4 Des 2026, Rama) Label yang terlihat pengunjung = **"Artikel"** (menu atas, footer, judul halaman, breadcrumb, bagian di /kabar). Bukan "Panduan" (dikira kursus masak) dan bukan "Tips Acara". Alamat tetap `/panduan/...` supaya indeks Google tidak mulai dari nol.
8. (4 Des 2026, Rama: "mubadzir dan redundant ada kabar dan artikel… kenapa ga digabung") Kabar **digabung** ke halaman Artikel: postingan Kabar dari /admin tampil sebagai kelompok "Kabar" paling atas di `/panduan`, menu & footer tidak lagi punya tautan Kabar, `/kabar` dialihkan permanen (308) ke `/panduan`. Detail `/kabar/<slug>` tetap hidup (alamat lama & indeks Google aman), tombol kembali + breadcrumb-nya mengarah ke Artikel. Versi EN `/en/news` tidak berubah (artikel panduan belum ada versi Inggris). Admin tetap menulis Kabar seperti biasa.

## Sampul artikel (4 Des 2026)

`sampul` boleh berupa file `public/panduan/<slug>.jpg` (1600×900) — dipakai untuk foto yang tidak boleh ikut berubah saat
slot /admin/foto diganti (sebelumnya artikel gubukan memakai slot yang ternyata berisi foto waffle, dan dua artikel masih foto stok).
Sumber foto asli: Studio Konten `brands/tiska/aset/foto/` (resolusi tinggi, makanan) dan pustaka SinaraCast (foto acara,
diambil satu panel dari kolase story 828 px lalu dipertajam: Lanczos + unsharp). Hindari foto story yang ada teks, harga, atau hasil AI.

Sumber ketiga (paling kaya): Google Drive Tiska "003.FOLDER TISKA → 001. TISKA EVENTS" (dibagikan publik oleh Rama, 2023–2026,
±176 acara / ±36 ribu file, per bulan → per acara → FOTO/VIDEO/IPHONE). Unduh resolusi tinggi tanpa login lewat
`https://drive.google.com/thumbnail?id=<fileId>&sz=w2400`, daftar isi folder lewat `embeddedfolderview?id=<folderId>`.
Sampul batch korporat (bukber lesehan, halal bihalal, prasmanan kantor, meja rapat, gala dinner) diambil dari sini.
Folder induk "003.FOLDER TISKA" (`18OcNmLpFOl8Exr41rSyabCc2Lh_Uj9ar`) juga punya folder **per produk** — cek di sini dulu sebelum bilang "foto tidak ada":
003. FOTO PRODUK · 004. FOOD TASTING · 006. LUNCH BOX & SNACK BOX · 007. BUFFET MENU · 008. STALL MENU · 009. HAMPERS ·
010. ANEKA TUMPENG (tumpeng besar, tumpeng mini wedding, tumpeng mini mika hitam) · 020. KONTEN.
Jangan pakai foto yang memperlihatkan logo/nama klien di sampul tanpa izin Rama.

## Studi kasus SRC Lido (4 Des 2026)

Rama: event SRC adalah acara yang paling dibanggakan. Fakta diambil dari naskah voice-over reels yang dikirim Rama + foto Drive
`2026/001. JANUARI/01. EVENT SRC LIDO`: Pesta Retail 2026 (apresiasi SRC Sampoerna untuk mitra retail), Januari 2026, lapangan
±1 ha kawasan Lido, ±4.000 tamu dengan sistem plating, ratusan kru, roti & es krim dari vendor sponsor disajikan bersamaan,
hujan H-3 → sepatu kru dibungkus plastik, jalur mendadak ditutup untuk VIP → rute alternatif. Jangan menambah angka/detail
di luar sumber itu. Catatan nama folder Drive: "GATHERING KEMENHAM (IBUIBU)" ternyata spanduknya acara paguyuban pensiunan
Kementerian ESDM di Cisarua — di artikel ditulis tanpa nama instansi.
