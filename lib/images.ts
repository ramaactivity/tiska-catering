/**
 * Pemetaan foto per section — sementara placeholder Unsplash (sesuai acuan visual).
 * Fase 4: ganti dengan foto asli Tiska di /public/images (lihat docs/06-asset-inventory.md).
 */

export const images = {
  hero: {
    src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2000&q=90",
    alt: "Suasana perayaan pernikahan dengan tata meja elegan",
  },
  sejarah: {
    src: "https://images.unsplash.com/photo-1530062845289-9109b2c9c868?auto=format&fit=crop&w=1400&q=88",
    alt: "Suasana persiapan hidangan katering",
  },
  /**
   * Foto per-era untuk scrollytelling Sejarah — urut sesuai timeline (lib/content.ts).
   * Placeholder; Fase 4 diganti foto arsip asli Tiska (lihat docs/06).
   */
  sejarahTimeline: [
    {
      src: "/images/layanan/tampah.jpg",
      alt: "Aneka kue tampah tradisional — cikal bakal Tiska dari dapur rumahan",
    },
    {
      src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=90",
      alt: "Resepsi pernikahan besar dengan tata meja elegan",
    },
    {
      src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=90",
      alt: "Sajian fine dining tertata berkelas — sentuhan seni generasi baru",
    },
    {
      src: "https://images.unsplash.com/photo-1530062845289-9109b2c9c868?auto=format&fit=crop&w=1400&q=90",
      alt: "Dapur produksi Tiska Catering",
    },
    {
      src: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=1400&q=90",
      alt: "Bingkisan hampers istimewa berpita emas",
    },
    {
      src: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1400&q=90",
      alt: "Sajian prasmanan megah tertata indah",
    },
  ],
  layanan: [
    {
      src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=88",
      alt: "Resepsi pernikahan dengan tata meja elegan",
    },
    {
      src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=88",
      alt: "Perayaan keluarga penuh kehangatan",
    },
    {
      src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=88",
      alt: "Suasana acara korporat",
    },
    {
      src: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=1200&q=88",
      alt: "Kotak makan praktis tertata rapi",
    },
    {
      src: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=1200&q=88",
      alt: "Bingkisan hampers istimewa berpita emas",
    },
    {
      src: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=88",
      alt: "Sajian prasmanan tertata indah",
    },
    {
      src: "https://images.unsplash.com/photo-1744175331258-f4758acce6ca?auto=format&fit=crop&w=1200&q=88",
      alt: "Stall sate dipanggang di atas bara — live cooking station",
    },
    {
      src: "/images/layanan/everyday-meal.jpg",
      alt: "Nasi kotak lengkap untuk makan harian rumahan dan kantoran",
    },
    {
      src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=88",
      alt: "Sajian fine dining tertata berkelas",
    },
    {
      src: "/images/layanan/tumpeng.jpg",
      alt: "Nasi tumpeng tersaji di atas daun pisang untuk syukuran",
    },
    {
      src: "/images/layanan/tampah.jpg",
      alt: "Aneka jajan pasar tradisional dalam tampah anyaman bambu",
    },
  ],
  /** Foto kategori menu beranda — key = id kategori (lib/content.ts) */
  menuRingkas: {
    indonesian: {
      src: "https://images.unsplash.com/photo-1562607635-4608ff48a859?auto=format&fit=crop&w=900&q=85",
      alt: "Sate dan aneka hidangan khas Indonesia",
    },
    asian: {
      src: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=900&q=85",
      alt: "Dimsum hangat dalam kukusan bambu",
    },
    western: {
      src: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&w=900&q=85",
      alt: "Steak panggang premium dengan asparagus",
    },
    mediterranean: {
      src: "https://images.unsplash.com/photo-1540914124281-342587941389?auto=format&fit=crop&w=900&q=85",
      alt: "Mezze segar khas Mediterania dengan hummus",
    },
    peranakan: {
      src: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=900&q=85",
      alt: "Hidangan berempah tersaji di atas daun pisang",
    },
    vegetarian: {
      src: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
      alt: "Sajian nabati segar penuh warna",
    },
    hampers: {
      src: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=900&q=85",
      alt: "Bingkisan istimewa berpita emas",
    },
  } as Record<string, { src: string; alt: string }>,
  /** Banner per kategori menu — key = id kategori di lib/content.ts */
  menuKategori: {
    indonesian: {
      src: "https://images.unsplash.com/photo-1562607635-4608ff48a859?auto=format&fit=crop&w=1600&q=88",
      alt: "Hidangan khas Indonesia tersaji elegan",
    },
    asian: {
      src: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1600&q=88",
      alt: "Sajian Asia yang menggugah selera",
    },
    western: {
      src: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&w=1600&q=88",
      alt: "Hidangan Western premium",
    },
    pasta: {
      src: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1600&q=88",
      alt: "Pasta segar diolah langsung",
    },
    mediterranean: {
      src: "https://images.unsplash.com/photo-1540914124281-342587941389?auto=format&fit=crop&w=1600&q=88",
      alt: "Mezze segar khas Mediterania",
    },
    peranakan: {
      src: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=1600&q=88",
      alt: "Hidangan Peranakan berempah",
    },
    vegetarian: {
      src: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1600&q=88",
      alt: "Sajian nabati segar penuh warna",
    },
    tumpeng: {
      src: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1600&q=88",
      alt: "Sajian perayaan tradisional",
    },
    hampers: {
      src: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=1600&q=88",
      alt: "Bingkisan hampers istimewa",
    },
  } as Record<string, { src: string; alt: string }>,
  /**
   * Galeri bawaan — foto asli acara Tiska (Drive "001. TISKA EVENTS", dipilih 4 Des 2026), file di public/galeri.
   * Dipakai selama /admin/galeri belum berisi foto. Urutan = urutan tampil; foto pertama tiap kategori jadi sorotan
   * billboard, jadi taruh foto mendatar di posisi itu. *En = teks halaman /en.
   */
  galeri: [
    {
      src: "/galeri/pernikahan-adat.jpg",
      alt: "Pengantin berbusana adat Jawa berjalan di tengah tamu di ballroom",
      judul: "Kirab pengantin adat Jawa",
      kategori: "Pernikahan",
      altEn: "A bride and groom in Javanese attire walking among guests in a ballroom",
      judulEn: "A Javanese wedding procession",
      kategoriEn: "Weddings",
    },
    {
      src: "/galeri/pernikahan-taman.jpg",
      alt: "Meja bundar bertaplak putih dan kursi kayu di bawah tenda kain, pernikahan di taman",
      judul: "Jamuan malam di taman",
      kategori: "Pernikahan",
      altEn: "Round tables with white linen and wooden chairs under fabric canopies at a garden wedding",
      judulEn: "An evening dinner in the garden",
      kategoriEn: "Weddings",
    },
    {
      src: "/galeri/pernikahan-rumah-kaca.jpg",
      alt: "Lorong pelaminan berhias bunga di dalam venue beratap kaca",
      judul: "Lorong bunga di rumah kaca",
      kategori: "Pernikahan",
      altEn: "A flower-lined aisle inside a glass-roofed wedding venue",
      judulEn: "A flower-lined aisle in the glasshouse",
      kategoriEn: "Weddings",
    },
    {
      src: "/galeri/pernikahan-ballroom.jpg",
      alt: "Meja bundar bertaplak krem dan rangkaian bunga putih di ballroom, meja prasmanan di sisi ruangan",
      judul: "Ballroom yang siap menyambut tamu",
      kategori: "Pernikahan",
      altEn: "Cream-dressed round tables and white floral arrangements in a ballroom, with the buffet along the side",
      judulEn: "A ballroom ready for guests",
      kategoriEn: "Weddings",
    },
    {
      src: "/galeri/korporat-lapangan.jpg",
      alt: "Ratusan meja bundar berkursi hitam di lapangan terbuka menghadap panggung",
      judul: "Meja tamu di lapangan Lido",
      kategori: "Korporat",
      altEn: "Hundreds of round tables with black chairs on an open field facing the stage",
      judulEn: "Guest tables on the Lido field",
      kategoriEn: "Corporate",
    },
    {
      src: "/galeri/korporat-bukber.jpg",
      alt: "Tamu mengambil sup hangat dari tim Tiska saat buka puasa bersama di kantor",
      judul: "Buka puasa bersama di kantor",
      kategori: "Korporat",
      altEn: "Guests receiving warm soup from the Tiska team at an office iftar",
      judulEn: "Breaking the fast at the office",
      kategoriEn: "Corporate",
    },
    {
      src: "/galeri/korporat-plating.jpg",
      alt: "Piring berisi nasi, sate, dan lauk di atas daun pisang, siap diantar ke meja tamu",
      judul: "Nasi, sate, dan lauk tertata per piring",
      kategori: "Korporat",
      altEn: "Plates of rice, satay and sides on banana leaf, ready to be served to guests",
      judulEn: "Rice, satay and sides, plated one by one",
      kategoriEn: "Corporate",
    },
    {
      src: "/galeri/prasmanan-deret.jpg",
      alt: "Deretan chafing dish, tumpukan piring, dan rangkaian bunga di meja prasmanan",
      judul: "Deretan prasmanan yang tertata",
      kategori: "Prasmanan",
      altEn: "A row of chafing dishes, stacked plates and flowers along the buffet table",
      judulEn: "A well-ordered buffet line",
      kategoriEn: "Buffet",
    },
    {
      src: "/galeri/prasmanan-gubukan.jpg",
      alt: "Jagung dan kacang rebus di tampah beralas daun pisang",
      judul: "Gubukan jagung dan kacang rebus",
      kategori: "Prasmanan",
      altEn: "Boiled corn and peanuts on banana-leaf-lined trays",
      judulEn: "A boiled corn and peanut station",
      kategoriEn: "Buffet",
    },
    {
      src: "/galeri/prasmanan-sate.jpg",
      alt: "Sate dan sate telur puyuh di dalam chafing dish",
      judul: "Sate hangat di chafing dish",
      kategori: "Prasmanan",
      altEn: "Satay and quail-egg skewers inside a chafing dish",
      judulEn: "Warm satay in the chafing dish",
      kategoriEn: "Buffet",
    },
    {
      src: "/galeri/perayaan-aqiqah.jpg",
      alt: "Tuan rumah berbusana batik berbagi hidangan di syukuran aqiqah",
      judul: "Kehangatan tuan rumah di syukuran aqiqah",
      kategori: "Perayaan",
      altEn: "Hosts in batik sharing a bite at an aqiqah celebration",
      judulEn: "Hosts sharing a moment at an aqiqah",
      kategoriEn: "Celebrations",
    },
    {
      src: "/galeri/perayaan-tamu.jpg",
      alt: "Tamu mengambil hidangan dari meja prasmanan berhias bunga",
      judul: "Tamu menikmati prasmanan syukuran",
      kategori: "Perayaan",
      altEn: "Guests serving themselves from a flower-decked buffet",
      judulEn: "Guests at the celebration buffet",
      kategoriEn: "Celebrations",
    },
    {
      src: "/galeri/dapur-plating.jpg",
      alt: "Chef Tiska bertopi putih menata hidangan pembuka di deretan piring",
      judul: "Plating satu per satu sebelum disajikan",
      kategori: "Di balik layar",
      altEn: "Tiska chefs in white toques plating starters along a row of plates",
      judulEn: "Plating each dish before service",
      kategoriEn: "Behind the scenes",
    },
    {
      src: "/galeri/dapur-tenda.jpg",
      alt: "Kru Tiska menata ratusan piring di meja panjang dalam tenda saji",
      judul: "Barisan plating di tenda saji",
      kategori: "Di balik layar",
      altEn: "The Tiska crew plating hundreds of dishes along a long table in the service tent",
      judulEn: "The plating line in the service tent",
      kategoriEn: "Behind the scenes",
    },
    {
      src: "/galeri/dapur-chef.jpg",
      alt: "Lima chef Tiska bertopi putih tersenyum di area dapur acara",
      judul: "Tim chef Tiska",
      kategori: "Di balik layar",
      altEn: "Five Tiska chefs in white toques smiling in the event kitchen",
      judulEn: "The Tiska chefs",
      kategoriEn: "Behind the scenes",
    },
    {
      src: "/galeri/dapur-kru.jpg",
      alt: "Kru dapur dan saji Tiska berseragam hitam berfoto bersama",
      judul: "Kru Tiska",
      kategori: "Di balik layar",
      altEn: "The Tiska kitchen and service crew in black uniforms, together",
      judulEn: "The Tiska crew",
      kategoriEn: "Behind the scenes",
    },
  ],
  cta: {
    src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=2000&q=90",
    alt: "Perayaan penuh kehangatan bersama Tiska",
  },
  profil: [
    {
      src: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1200&q=88",
      alt: "Momen hangat pelanggan merayakan kebersamaan",
    },
    {
      src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=88",
      alt: "Meja perjamuan dengan hidangan tertata rapi",
    },
  ],
  /**
   * Foto tim — key = id anggota (lib/content.ts → teamGroups). Default kosong:
   * komponen menampilkan monogram inisial sampai foto asli di-upload via /admin/foto.
   */
  team: {
    bimo: { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&h=1000&q=85", alt: "Bimo Haryo Dewanto" },
    rita: { src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&h=1000&q=85", alt: "Rita Ariyani" },
    ariz: { src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&h=1000&q=85", alt: "Ariz Rakhma" },
    reza: { src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&h=1000&q=85", alt: "Reza Devyan" },
    ramadan: { src: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&h=1000&q=85", alt: "Ramadan Saputra" },
    laksmi: { src: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&h=1000&q=85", alt: "Dr. Laksmi Dewayani" },
    sarinah: { src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&h=1000&q=85", alt: "Sarinah" },
    sulistiyowati: { src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&h=1000&q=85", alt: "Sulistiyowati" },
    yoga: { src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&h=1000&q=85", alt: "Yoga Gusmantara" },
    asep: { src: "https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=800&h=1000&q=85", alt: "Asep Saepulloh" },
    sukir: { src: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=800&h=1000&q=85", alt: "Sukir Edi Setiyawan" },
  } as Record<string, { src: string; alt: string }>,
};
