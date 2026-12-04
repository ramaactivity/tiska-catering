# Audit GEO, Konten & Konversi: tiskacatering.com (live, 4 Des 2026)

**Cara audit:** 13 halaman live diambil lewat `render_page.py` (tanpa JS). Teks bersih dari trafilatura, JSON-LD, form, dan sumber gambar diperiksa satu per satu. Akses dites dengan 7 user-agent bot. Profil di luar situs dicek langsung: LinkedIn, YouTube, Wikipedia API, Bridestory, Popbela, KBW Love, WeddingMarket, PERKAWIS, dan puribegawan.com.

**Batasan (harus dibaca):**
- Tes langsung ke ChatGPT/Perplexity/AIO **tidak bisa dijalankan**: tidak ada DataForSEO, permintaan ke Google diblokir izin, dan Bing lewat WebFetch hanya mengembalikan hasil sampah (togel, Canva).
- Karena itu, "siapa yang disebut AI" di bawah ini disimpulkan dari sumber yang biasa dikutip AI (listicle). Itu **perkiraan**, bukan hasil ukur.
- Reddit menolak akses (403). Instagram minta login.

Item yang sudah beres 30 Sep **terverifikasi live**: FAQ terbaca di DOM, `/tentang` ada, 3 artikel ID+EN, `llms.txt` ada, PDF company profile 200, `/index.php` di-redirect 308 ke `/`, dan angka 45+/350+/8.000+/800+ dirender server.

## Skor GEO: **60/100**

| Dimensi | Bobot | Skor | Alasan singkat |
|---|---|---|---|
| Citability | 25% | 60 | FAQ menjawab langsung (25 pax, H-30/14/3, PB1 10%, 4–6 jam, service charge 15%/21%). Tapi halaman cuma 350–570 kata, artikel ±300 kata, nol studi kasus |
| Struktur | 20% | 72 | H2/H3 rapi + FAQ. Judul section puitis ("Agenda yang tidak boleh meleset"), bukan berbentuk pertanyaan |
| Multi-modal | 15% | 30 | `/galeri` 100% Unsplash (28 referensi). Halaman pernikahan, korporat, dan Bogor nol foto makanan asli. Video YouTube tidak dipasang |
| Otoritas & merek | 20% | 40 | Tidak ada di Wikipedia. Data entitas di luar situs saling bertentangan (lihat bawah). Satu testimoni. Nomor sertifikat tidak ada. Penulis artikel = organisasi |
| Teknis | 20% | 92 | SSR. Semua bot dapat 200 dan isi lengkap. `llms.txt` bagus. Schema `@graph` tunggal, sitemap 36 URL |

**Skor per platform (perkiraan):** Google AIO 55 (GBP 4,8★/33 ulasan membantu) · ChatGPT 45 · Perplexity 50 (suka listicle, Tiska ada di 2) · Bing Copilot 40.

**Akses crawler AI (robots.txt = `User-Agent: * Allow: /`, kecuali /admin dan /api).** Semua diizinkan, dan semua dites dapat HTTP 200 dengan isi lengkap (string "350 acara" ada):
- Untuk pencarian AI: OAI-SearchBot, Claude-SearchBot, PerplexityBot, bingbot.
- Untuk pelatihan model: GPTBot, ClaudeBot, CCBot.
- Google-Extended dan Applebot-Extended tidak disebut, jadi ikut aturan `*` (diizinkan). Keduanya hanya mengatur pelatihan model Gemini/Apple, bukan tampil di Google Search/AIO atau Siri.
- Tidak perlu diubah. Lisensi RSL (`/license.xml`) tidak ada (404). Opsional.

---

## 1. POV pakar GEO / AI search

**Kejelasan entitas di situs sendiri: bagus.** "Tiska Catering Service, Bogor, 1980, tiga generasi, Halal + HACCP, Jl. Julang 1 No. 3" konsisten di `llms.txt`, schema, `/tentang`, dan FAQ.

**Masalahnya: di luar situs, data Tiska saling bertentangan.** Mesin AI menggabungkan sumber-sumber ini:
- **LinkedIn** (9 pengikut): "Founded **1988**", "berdiri selama lebih dari **35 tahun**". Kolom website malah menaut ke `instagram.com/tiska.catering`, bukan ke situs.
- **Handle Instagram terbelah.** `sameAs` di schema memakai `@tiskacatering`. LinkedIn dan Popbela memakai `@tiska.catering`.
- **Popbela (#7, Jul 2025)**: alamat "Jl. **Waliwis** No.3", "halal **MUI**", dan "opsi **bebas gluten**". Situs sendiri tidak pernah menyebut gluten. AI bisa mengulang klaim ini tanpa ada yang meluruskan.
- **H2 halaman pernikahan "Sejak 1990 di gedung-gedung…"** kalau dikutip lepas dari konteksnya bersaing dengan 1980. Halaman Jakarta juga memuat "Sejak 1990".
- **Nama "Tiska" bentrok dengan tanda penghargaan Pramuka (Tiska/Tigor).** Hasil Bing yang terambil penuh Pramuka. Hasil itu kurang bisa dipercaya, tapi bentrok namanya nyata. Selalu pakai "Tiska Catering", jangan "Tiska" saja.
- **Wikipedia**: 0 hasil (ID & EN). **YouTube**: ada **dua channel**:
  - Lama `@tiskacatering7900`: 6 video, termasuk "Buka Puasa Bersama dengan Teuku Wisnu & Shireen Sungkar" (4.192 tayangan) dan "…dengan Slank dan Eagle".
  - Baru `@tiskacatering3378`: "Family Gathering 2026" (76 tayangan).
  - Tidak satu pun masuk `sameAs` atau dipasang di situs. Padahal YouTube adalah sinyal merek dengan korelasi tertinggi ke kutipan AI.
- **Klaim rekanan Puri Begawan**: halaman beranda, about, dan grand-ballroom puribegawan.com tidak menyebut Tiska. Klaimnya belum dikuatkan pihak ketiga.
- **Testimoni** di situs diberi label "Acara Peluncuran", sementara videonya berjudul "Buka Puasa Bersama". **Perlu dicek**, bisa saja dua acara berbeda.

**Kutipan pihak ketiga yang ada:**
- KBW Love (diperbarui 4 Sep 2026): Tiska di urutan #9 dari 10. Diframing sebagai "cakupan menu lebih luas, Nusantara hingga Western".
- Untuk **"resepsi bernuansa Sunda"**, KBW menyebut **Fnz dan Diva**, bukan Tiska.
- WeddingMarket: 0 sebutan.
- Bridestory: 5/5 dari 1 ulasan, 24 proyek, tanpa tautan ke situs.
- PERKAWIS (Pemkot Bogor): alamat benar, tanpa tautan.
- Untuk "catering kantor Jakarta halal", riset 25 Sep menunjukkan Jagarasa dan Medina yang paling sering muncul. **Perkiraan:** AI saat ini jarang menyebut Tiska untuk kueri korporat.

**Citability per halaman:**
- **Beranda (1.176 kata):** angka bagus, tapi H1 slogan Inggris. Blok "Tentang" bernada puitis, bukan fakta yang bisa dikutip.
- **/layanan/katering-korporat (567):** passage terkuat ("lebih dari 350 acara per tahun dan 8.000 pesanan setiap bulan… dari dapur kami di Bogor"). Tapi klien hanya disebut sektornya ("perbankan, energi…"). Nama klien cuma ada di alt logo, dan tidak ada satu pun kasus.
- **/layanan/katering-pernikahan (557):** tidak ada adat (Sunda/Jawa/Betawi), tidak ada kapasitas, nol foto asli.
- **/area/jakarta (425) dan /area/bogor (354):** tipis. Bogor itu kandang sendiri tapi cuma 354 kata. Jakarta menyebut Sudirman/Kuningan/TB Simatupang tanpa bukti (gedung/venue yang pernah dilayani).
- **/tentang (569):** timeline bagus (1980, 1990, 2017, 2019 Bintaro, 2020, 2024). Satu-satunya paragraf ringkasan cuma 2 kalimat.
- **/kabar (3 artikel, ±277–317 kata, semua terbit 30 Sep):** isinya jujur dan *answer-first* (jempol untuk "Membaca Biaya Katering"). Tapi pendek, penulisnya organisasi, gambarnya Unsplash, dan tidak ada artikel baru dalam 2 bulan.
- **/menu:** hanya 150 kata yang terbaca mesin. Klaim "800+ menu" tidak bisa dibuktikan oleh crawler.

**Celah konten (pertanyaan pelanggan yang situs tidak bisa jawab):**
- **Katering harian kantor:** mekanisme langganan, minimum per hari, rotasi menu, jam antar, kontrak, invoice/NPWP/faktur pajak, termin bayar. Semuanya nol sebutan.
- **Pembayaran & perubahan:** DP, pelunasan, pembatalan/reschedule, perubahan jumlah pax. Nol.
- **Kapasitas:** maksimum pax per acara dan jumlah acara bersamaan. Hanya tertulis "ratusan peserta".
- **Adat:** Sunda (nasi liwet, prasmanan Sunda, menu siraman/ngeuyeuk seureuh), Betawi, Jawa. Kata "Sunda" muncul 0 kali.
- **Diet:** alergi, bebas gluten, menu anak, rendah gula. Hanya vegetarian yang disebut.
- **Yang sudah termasuk paket:** alat saji, meja buffet, dekor meja, rasio pramusaji, dan kebutuhan di rumah (dapur, listrik, parkir).
- **Bukti:** nomor sertifikat Halal BPJPH, lembaga sertifikasi HACCP, daftar venue/hotel Jakarta yang pernah dilayani, studi kasus.

---

## 2. POV digital marketer / website

**Jalur konversi.**
- Sudah solid: WhatsApp di mana-mana (20 tautan di beranda) dengan pesan pembuka. Form "Ceritakan acara Anda" ada di halaman layanan/area (nama, perusahaan, jenis acara, tanggal, pax, lokasi) dan diteruskan ke WhatsApp. PDF company profile ada di halaman korporat dan /tentang.
- **Beranda tidak punya form.**
- PDF tidak ada di halaman pernikahan.
- Tidak ada jalur email/RFQ untuk bagian pengadaan yang tidak boleh memakai WhatsApp pribadi. `mailto` ada, tapi tidak ada form penawaran formal.

**Sinyal kepercayaan.**
- Ada: 24 logo klien (BI, BCA, Mandiri, Pertamina, PLN, Telkom, BMW…), badge Halal + HACCP, 11 profil tim, GBP 4,8★.
- Lemah:
  - **Satu testimoni**, dan tidak ada testimoni korporat.
  - Nol studi kasus, padahal ada video Dentsply, Family Gathering 2026, dan wedding 2019.
  - Badge tanpa nomor sertifikat.
  - Galeri foto stok. Ini **risiko kepercayaan terbesar**: pembeli yang jeli akan mengenali Unsplash, dan "portofolio" stok bertabrakan langsung dengan "let the customer be the spotlight".

**Posisi vs pesaing.**
- Medina memajang PwC/Unilever/Pertamina.
- Nendia memajang widget 1.182 ulasan.
- Puspa (1984) punya sekitar 60 catatan pernikahan asli plus tabel venue rekanan.
- Tiska punya cerita warisan terkuat (1980, tiga generasi, satu dapur) dan teknik situs terbaik, tapi **bukti paling tipis**.
- Ruang yang kosong (menurut riset 25 Sep): katering korporat premium Jakarta yang transparan soal komponen biaya tanpa daftar harga. Artikel "Membaca Biaya Katering" sudah memulainya.

**Kesegaran konten.** 3 artikel, semua tanggal 30 Sep, belum ada yang baru dalam 9 minggu. Pesaing aktif menerbitkan 2–4 artikel per bulan.

**E-E-A-T.** Tidak ada penulis bernama. Pengalaman nyata (Ibu Titiek, Head Kitchen, Kapten) tidak pernah bicara sebagai orang pertama di artikel. Tim sudah ada di /tentang, tapi belum dihubungkan ke konten.

---

## 3. POV calon pelanggan

**(a) Staf HR/GA, Jakarta: makan siang harian + town hall 200 pax per kuartal.**
- Masuk dari /layanan/katering-korporat. Langsung ketemu logo bank dan BUMN (lega), Halal + HACCP (lega), "350 acara/tahun" (lega).
- Lalu mencari "katering harian kantor" dan cuma dapat satu kalimat: "Everyday meal catering yang konsisten setiap hari."
- Tidak ketemu: minimum porsi per hari, contoh rotasi menu mingguan, jam antar, kontrak bulanan, faktur pajak/NPWP, termin 30 hari.
- Untuk town hall 200 pax: tidak ada bukti pernah menangani acara korporat sebesar itu (tanpa kasus, tanpa foto asli).
- Mengunduh PDF, lalu harus bertanya lewat WhatsApp pribadi, padahal kantornya mewajibkan vendor lewat email/PO.
- **Titik keluar:** tidak ada halaman harian dan tidak ada info administrasi. Dia membandingkan dengan vendor box yang menulis "langganan mulai…".

**(b) Ibu pengantin, Bogor: resepsi adat Sunda 500 tamu.**
- Buka /layanan/katering-pernikahan dan /area/bogor. Puri Begawan menarik.
- Mencari "Sunda", "nasi liwet", "siraman": nol hasil.
- Mencari foto pelaminan dan prasmanan asli: yang ada logo dan gambar stok.
- Tanya kapasitas 500 tamu, berapa stall, berapa pramusaji: tidak terjawab.
- Waktu bertanya ke ChatGPT/listicle, yang muncul untuk "Sunda" adalah Fnz dan Diva (KBW Love).
- **Titik keluar:** ragu Tiska paham adat. Bisa juga dia tetap chat karena ada test food yang diantar ke rumah (fitur ini kuat, tonjolkan).

**(c) Tuan rumah ulang tahun, Jakarta Selatan: 40 orang private dinner.**
- /layanan/acara-privat menjawab "mulai 20 pax", fine dining plated, test food. Bagus.
- Tidak ketemu: contoh menu dinner 3–5 course, berapa staf yang datang, apakah perlu dapur di rumah, alat yang dibawa, dan ongkos kirim Bogor–Jaksel. Dia juga tidak menemukan foto plated asli.
- Service charge minimal Rp2.500.000 untuk Jabodetabek tertulis di artikel biaya, tapi **tidak ada di halaman acara privat**. Dia akan terkejut belakangan.
- **Titik keluar:** paling dekat ke konversi dari ketiga persona. Kemungkinan tetap chat WhatsApp.

---

## Top 12 aksi (dampak × usaha)

| # | Aksi | Dampak | Usaha |
|---|---|---|---|
| 1 | **Bereskan data entitas di luar situs:** LinkedIn 1988→1980, "35"→"45 tahun", website→tiskacatering.com. Satukan handle IG. Minta Popbela mengoreksi alamat dan klaim gluten. Gabungkan 2 channel YouTube | Tinggi (AI menggabungkan sumber) | 1–2 jam, Rama |
| 2 | **Foto asli** di /galeri, halaman pernikahan, korporat, dan Bogor (ganti 28 Unsplash di galeri dulu) | Tinggi | Sedang, butuh foto Tiska |
| 3 | **Halaman katering harian kantor**: mekanisme, minimum, rotasi menu, jam antar, kontrak, faktur/NPWP, termin | Tinggi (segmen #1) | Sedang |
| 4 | **Nomor sertifikat Halal BPJPH + lembaga HACCP** tampil. Jawab gluten ya/tidak | Tinggi | Rendah (data) |
| 5 | **3 studi kasus** di Kabar (Family Gathering 2026, Dentsply, satu pernikahan), lengkap pax, venue, menu, dan izin klien | Tinggi | Sedang |
| 6 | **Pasang video YouTube** (Wisnu & Shireen, Slank & Eagle) + `VideoObject`. Tambah YouTube, LinkedIn, dan Bridestory ke `sameAs`. Jadikan Slank & Eagle testimoni kedua | Sedang–tinggi | Rendah |
| 7 | **Konten adat Sunda** (section di halaman pernikahan + artikel) | Tinggi (Bogor) | Rendah–sedang |
| 8 | **FAQ ketentuan pesanan:** DP, pelunasan, pembatalan, reschedule, perubahan pax, kapasitas maksimum, apa yang sudah termasuk | Tinggi | Rendah (data) |
| 9 | **Nama hidangan di /menu sebagai teks** supaya "800+" bisa dibuktikan | Sedang | Sedang |
| 10 | **Penulis bernama** (Rita/Bimo/Head Kitchen) + schema `Person`. Panjangkan 3 artikel ke 600–900 kata. Jadwal 2 artikel/bulan | Sedang | Rendah per artikel |
| 11 | **Di luar situs:** tautan Bridestory + ulasan, profil WeddingMarket, tautan PERKAWIS, minta Puri Begawan mencantumkan Tiska, mesin ulasan GBP | Sedang–tinggi | Sedang, berkelanjutan |
| 12 | **H2 berbentuk pertanyaan + kalimat jawaban dulu** di halaman layanan/area. Ubah "Sejak 1990" jadi "Pernikahan gedung sejak 1990 (berdiri 1980)". Taruh blok fakta + service charge di halaman acara privat. Form + PDF di beranda dan halaman pernikahan | Sedang | Rendah |

## Ide artikel (22) dan intent pencarian

1. Cara memilih katering harian kantor: checklist untuk HR/GA (komersial, korporat)
2. Langganan makan siang karyawan: cara kerja, rotasi menu, dan administrasinya (informasional, korporat)
3. Dokumen vendor katering untuk pengadaan: NPWP, faktur, PO, termin (transaksional B2B)
4. Menyiapkan katering town hall 200–500 peserta: alur, stall, waktu saji (perencanaan korporat)
5. Prasmanan vs nasi box vs coffee break untuk rapat dan training (perbandingan)
6. Katering halal untuk kantor di Jakarta: arti sertifikat BPJPH dan HACCP (kepercayaan, kueri "halal Jakarta")
7. Kisah perayaan: Family Gathering 2026 (studi kasus, bukti)
8. Menu prasmanan resepsi adat Sunda: dari nasi liwet sampai jajan pasar (adat, Bogor)
9. Rangkaian pernikahan Sunda dan hidangan tiap acaranya: lamaran, siraman, akad, resepsi (informasional)
10. Menghitung porsi untuk 500 tamu undangan (perencanaan, kueri "porsi catering 500 orang")
11. Katering di Puri Begawan: yang perlu diketahui calon pengantin (navigasi venue)
12. Venue luar rekanan dan cover charge: cara membacanya (biaya, pernikahan)
13. Test food: apa yang dicicipi, kapan, dan berapa orang ikut (pertimbangan)
14. Private dinner di rumah untuk 20–50 tamu: kebutuhan ruang, staf, dan alat (acara privat, Jakarta Selatan)
15. Contoh susunan menu fine dining 4 course untuk ulang tahun (inspirasi, privat)
16. Menu untuk tamu dengan alergi, vegetarian, atau bebas gluten (diet, sekaligus menutup klaim Popbela)
17. Apa saja yang termasuk dalam layanan katering: alat, pramusaji, durasi (pertimbangan, transparansi)
18. DP, pelunasan, dan perubahan jumlah tamu: ketentuan yang adil (transaksional)
19. Hampers Lebaran korporat: tenggat pesan dan logistik pengiriman massal (musiman, terbitkan 6–8 minggu sebelum Ramadan)
20. Tumpeng untuk syukuran kantor: ukuran, makna, pemesanan (lokal, korporat)
21. 45 tahun Tiska Catering: dari Aneka Kue Tampah Mini ke dapur Tanah Sereal (entitas/merek, bahan untuk media Bogor)
22. Satu hari di dapur Tiska: dari belanja pagi sampai pengiriman ke Jakarta (E-E-A-T, pengalaman)

*Semua angka di atas berasal dari halaman live dan sumber yang disebut. Skor platform dan "siapa yang disebut AI" adalah perkiraan.*
