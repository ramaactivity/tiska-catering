/**
 * Halaman layanan & area (SEO) — copy ID + EN berdampingan agar terjemahan
 * mudah dijaga sinkron. Semua fakta bersumber dari lib/content.ts (FAQ,
 * timeline, reasons) & keputusan Rama (25 Sep 2026). JANGAN menambah klaim
 * harga, "terbaik", atau fakta yang belum dikonfirmasi.
 */
import type { RichText } from "./content";
import type { Lang } from "./i18n";

export type LandingItem = { term: string; text: string };

export type LandingBlock =
  | { type: "prose"; heading: RichText; paragraphs: string[] }
  | { type: "list"; heading: RichText; intro?: string; items: LandingItem[] }
  | { type: "steps"; heading: RichText; items: LandingItem[] };

export type LandingCopy = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: RichText;
  intro: string;
  blocks: LandingBlock[];
  faq: { q: string; a: string }[];
};

export type Landing = {
  kind: "service" | "area";
  /** Area induk (slug id), mis. "jakarta" untuk Jakarta Selatan — dipakai breadcrumb. */
  induk?: string;
  slug: Record<Lang, string>;
  /** Label pendek untuk tautan internal & breadcrumb */
  label: Record<Lang, string>;
  /** Foto lebar di bawah judul. Wajib foto asli acara/produk Tiska (bukan stok atau Wikimedia). */
  foto: { src: string; alt: Record<Lang, string> };
  showKlien?: boolean;
  showSertifikasi?: boolean;
  showCompanyProfile?: boolean;
  /** Formulir penawaran: korporat menanyakan nama perusahaan */
  quote: "corporate" | "event";
  copy: Record<Lang, LandingCopy>;
};

/** Taruh PDF di public/ dengan nama ini — tombol unduh muncul otomatis. */
/**
 * Company profile per bahasa. Berkas asli dari Rama berukuran 42 MB dan 36 MB —
 * terlalu berat untuk diunduh lewat data seluler dan untuk masuk git. Halaman
 * dirasterisasi ulang pada 1600px mutu 58, hasilnya 3,4 MB dan 4,8 MB dengan
 * tampilan yang praktis sama di layar.
 */
export const companyProfilePdf: Record<"id" | "en", string> = {
  id: "/dokumen/company-profile-tiska-catering.pdf",
  en: "/dokumen/company-profile-tiska-catering-en.pdf",
};

// ─── Blok bersama ───────────────────────────────────────────────────────────

const langkah: Record<Lang, LandingBlock> = {
  id: {
    type: "steps",
    heading: [{ text: "Cara kami " }, { text: "bekerja", italic: true }],
    items: [
      {
        term: "Konsultasi",
        text: "Ceritakan tanggal, jumlah tamu, lokasi, dan konsep acara melalui WhatsApp. Tim kami mendengarkan dulu sebelum menyarankan menu.",
      },
      {
        term: "Penawaran & menu",
        text: "Kami menyusun penawaran dan pilihan menu dari lebih dari 800 hidangan — Nusantara, Asian, Western, Mediterranean, Peranakan, hingga vegetarian — atau menu custom sesuai tema.",
      },
      {
        term: "Test food",
        text: "Cicipi dulu sebelum memutuskan. Hidangan test food dapat kami antar langsung ke rumah atau kantor Anda.",
      },
      {
        term: "Hari acara",
        text: "Tim kami tiba lebih awal, menata, menyajikan, dan menjaga alur hidangan selama acara — standar layanan 4–6 jam sejak tiba di lokasi.",
      },
    ],
  },
  en: {
    type: "steps",
    heading: [{ text: "How we " }, { text: "work", italic: true }],
    items: [
      {
        term: "Consultation",
        text: "Share your date, guest count, venue, and concept with us on WhatsApp. We listen first, then suggest a menu.",
      },
      {
        term: "Proposal & menu",
        text: "We prepare a proposal and menu from more than 800 dishes — Indonesian, Asian, Western, Mediterranean, Peranakan, and vegetarian — or a custom menu built around your theme.",
      },
      {
        term: "Food tasting",
        text: "Taste before you decide. We can deliver the tasting menu directly to your home or office.",
      },
      {
        term: "On the day",
        text: "Our team arrives early to set up, serve, and pace the service throughout the event — our standard service runs 4–6 hours from arrival.",
      },
    ],
  },
};

const faqWaktu: Record<Lang, { q: string; a: string }> = {
  id: {
    q: "Berapa lama sebelumnya saya perlu memesan?",
    a: "Sebagai panduan: H-30 untuk acara besar seperti pernikahan atau gala, H-14 untuk acara sedang, dan H-3 untuk acara casual. Untuk kebutuhan mendadak, tetap hubungi kami — akan kami usahakan.",
  },
  en: {
    q: "How far in advance should I book?",
    a: "As a guide: 30 days ahead for large events such as weddings or galas, 14 days for mid-sized events, and 3 days for casual gatherings. For short-notice requests, please still reach out — we will do our best.",
  },
};

const faqMinimum: Record<Lang, { q: string; a: string }> = {
  id: {
    q: "Berapa minimum pemesanannya?",
    a: "Minimum 25 pax untuk buffet maupun meal box. Untuk acara yang lebih intim, kami dapat melayani mulai 20 pax dengan penyesuaian ketentuan service charge.",
  },
  en: {
    q: "What is the minimum order?",
    a: "A minimum of 25 guests for buffet or meal boxes. For more intimate gatherings we can serve from 20 guests, with an adjusted service charge.",
  },
};

const faqTestFood: Record<Lang, { q: string; a: string }> = {
  id: {
    q: "Bisakah test food sebelum memesan?",
    a: "Bisa. Hidangan test food dapat kami antar langsung ke rumah atau kantor Anda.",
  },
  en: {
    q: "Can we arrange a food tasting first?",
    a: "Yes. We can deliver the tasting menu directly to your home or office.",
  },
};

// ─── Halaman layanan ────────────────────────────────────────────────────────

export const services: Landing[] = [
  {
    kind: "service",
    slug: { id: "katering-korporat", en: "corporate-catering" },
    foto: {
      src: "/galeri/korporat-lapangan.jpg",
      alt: { id: "Ratusan meja bundar berkursi hitam di lapangan terbuka menghadap panggung", en: "Hundreds of round tables with black chairs on an open field facing the stage" },
    },
    label: { id: "Katering Korporat", en: "Corporate Catering" },
    showKlien: true,
    showSertifikasi: true,
    showCompanyProfile: true,
    quote: "corporate",
    copy: {
      id: {
        metaTitle: "Catering Korporat & Perusahaan di Jakarta | Tiska Catering",
        metaDescription:
          "Catering korporat untuk rapat, training, seminar, launching, gathering, hingga gala dinner di Jakarta, Bogor & JaDeTaBek. 350+ acara per tahun, dapur Halal & HACCP, sejak 1980.",
        eyebrow: "Layanan · Korporat & Institusi",
        h1: [
          { text: "Katering korporat " },
          { text: "untuk Jakarta & sekitarnya", italic: true },
        ],
        intro:
          "Dari rapat pagi hingga gala malam — hidangan yang tiba tepat waktu, tersaji rapi, dan membuat tamu perusahaan Anda merasa dihargai.",
        blocks: [
          {
            type: "prose",
            heading: [
              { text: "Agenda yang " },
              { text: "tidak boleh meleset", italic: true },
            ],
            paragraphs: [
              "Acara perusahaan jarang memberi ruang untuk kesalahan: jadwal ketat, tamu penting, dan nama baik institusi dipertaruhkan. Karena itu kami bekerja dengan skala dan sistem yang teruji — lebih dari 350 acara per tahun dan lebih dari 8.000 pesanan setiap bulan, semuanya dari dapur kami di Bogor.",
              "Perbankan, energi, otomotif, telekomunikasi, hingga lembaga negara telah mempercayakan jamuan mereka kepada Tiska. Kami memahami bahwa di acara korporat, hidangan yang baik adalah hidangan yang tidak mengalihkan perhatian dari tujuan acara — tepat waktu, konsisten, dan tertata.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Agenda yang " }, { text: "kami layani", italic: true }],
            items: [
              {
                term: "Rapat & training",
                text: "Coffee break, snack box, dan lunch box untuk agenda harian maupun pelatihan beberapa hari.",
              },
              {
                term: "Seminar & konferensi",
                text: "Buffet dan jamuan untuk ratusan peserta dengan alur penyajian yang cepat dan tertib.",
              },
              {
                term: "Peluncuran produk",
                text: "Hidangan yang menyatu dengan konsep acara, dari finger food hingga foodstall bertema.",
              },
              {
                term: "Gathering & family day",
                text: "Foodstall dan live cooking — egg station, grill, BBQ, hingga steak — yang menghidupkan suasana.",
              },
              {
                term: "Gala dinner & jamuan VIP",
                text: "Fine dining plated dan banquet service berstandar tinggi untuk tamu VIP maupun VVIP.",
              },
              {
                term: "Katering harian kantor",
                text: "Everyday meal catering yang konsisten setiap hari untuk karyawan dan tim operasional.",
              },
              {
                term: "Hampers relasi bisnis",
                text: "Bingkisan istimewa untuk klien dan mitra di momen hari raya maupun perayaan perusahaan.",
              },
            ],
          },
          langkah.id,
        ],
        faq: [
          faqMinimum.id,
          faqTestFood.id,
          faqWaktu.id,
          {
            q: "Apakah dapur Tiska bersertifikat?",
            a: "Ya. Setiap hidangan diolah di dapur bersertifikat Halal yang menerapkan sistem keamanan pangan HACCP.",
          },
          {
            q: "Apakah makanan tetap segar dikirim ke kantor di Jakarta?",
            a: "Ya. Hidangan disiapkan di dapur kami di Bogor dan dikirim ke kantor Anda di Jakarta dengan pengemasan dan logistik yang menjaga hidangan tetap segar dan higienis.",
          },
        ],
      },
      en: {
        metaTitle: "Corporate Catering in Jakarta | Tiska Catering",
        metaDescription:
          "Corporate catering for meetings, trainings, seminars, product launches, gatherings, and gala dinners across Jakarta, Bogor & Greater Jakarta. 350+ events a year, Halal & HACCP kitchen, since 1980.",
        eyebrow: "Services · Corporate & Institutions",
        h1: [
          { text: "Corporate catering " },
          { text: "for Jakarta and beyond", italic: true },
        ],
        intro:
          "From morning meetings to evening galas — food that arrives on time, is served with care, and makes your company's guests feel valued.",
        blocks: [
          {
            type: "prose",
            heading: [
              { text: "Agendas that " },
              { text: "cannot slip", italic: true },
            ],
            paragraphs: [
              "Corporate events leave little room for error: tight schedules, important guests, and an institution's reputation on the line. That is why we work with proven scale and systems — more than 350 events a year and over 8,000 orders every month, all from our kitchen in Bogor.",
              "Banks, energy and automotive companies, telecoms, and state institutions have entrusted their functions to Tiska. At a corporate event, good food is food that never distracts from the purpose of the day — punctual, consistent, and well presented.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Occasions " }, { text: "we cater", italic: true }],
            items: [
              {
                term: "Meetings & trainings",
                text: "Coffee breaks, snack boxes, and lunch boxes for daily agendas or multi-day trainings.",
              },
              {
                term: "Seminars & conferences",
                text: "Buffets and receptions for hundreds of attendees, served quickly and in good order.",
              },
              {
                term: "Product launches",
                text: "Food that fits the concept of the event, from finger food to themed food stalls.",
              },
              {
                term: "Gatherings & family days",
                text: "Food stalls and live cooking — egg station, grill, BBQ, and steak — that bring the room to life.",
              },
              {
                term: "Gala dinners & VIP functions",
                text: "Plated fine dining and banquet service to a high standard for VIP and VVIP guests.",
              },
              {
                term: "Daily office catering",
                text: "Everyday meal catering, consistent day after day, for employees and operational teams.",
              },
              {
                term: "Corporate hampers",
                text: "Thoughtful hampers for clients and partners during festive seasons and company celebrations.",
              },
            ],
          },
          langkah.en,
        ],
        faq: [
          faqMinimum.en,
          faqTestFood.en,
          faqWaktu.en,
          {
            q: "Is Tiska's kitchen certified?",
            a: "Yes. Every dish is prepared in a Halal-certified kitchen that applies the HACCP food safety system.",
          },
          {
            q: "Does the food stay fresh when delivered to offices in Jakarta?",
            a: "Yes. Every dish is prepared in our kitchen in Bogor and delivered to your office in Jakarta with packaging and logistics that keep it fresh and hygienic.",
          },
        ],
      },
    },
  },
  {
    kind: "service",
    slug: { id: "katering-pernikahan", en: "wedding-catering" },
    foto: {
      src: "/galeri/pernikahan-ballroom.jpg",
      alt: { id: "Meja bundar bertaplak krem dan rangkaian bunga putih di ballroom, meja prasmanan di sisi ruangan", en: "Cream-dressed round tables and white floral arrangements in a ballroom, with the buffet along the side" },
    },
    label: { id: "Katering Pernikahan", en: "Wedding Catering" },
    showSertifikasi: true,
    quote: "event",
    copy: {
      id: {
        metaTitle: "Catering Pernikahan Jakarta & Bogor | Tiska Catering",
        metaDescription:
          "Catering pernikahan untuk akad, lamaran, resepsi, hingga intimate wedding di Jakarta, Bogor & JaDeTaBek. 800+ pilihan menu, test food, rekanan Puri Begawan. Sejak 1980.",
        eyebrow: "Layanan · Pernikahan",
        h1: [
          { text: "Katering pernikahan, " },
          { text: "untuk hari milik Anda", italic: true },
        ],
        intro:
          "Kami menyiapkan hidangannya, agar Anda dan keluarga bisa sepenuhnya hadir di hari itu.",
        blocks: [
          {
            type: "prose",
            heading: [
              { text: "Pernikahan gedung di Bogor & Jakarta " },
              { text: "sejak 1990", italic: true },
            ],
            paragraphs: [
              "Berdiri pada 1980 dari dapur rumahan, Tiska mulai melayani pernikahan besar di gedung-gedung Bogor dan Jakarta sejak 1990. Tiga generasi kemudian, prinsipnya tetap sama: hidangan yang membuat tamu merasa diistimewakan, sementara sorotan tetap milik kedua mempelai.",
              "Menu dapat disusun dari lebih dari 800 pilihan — hidangan Nusantara, Peranakan, Asian, Western, hingga Mediterranean — atau dirancang khusus mengikuti tema dan tradisi keluarga Anda. Semua dimulai dengan percakapan, lalu test food yang bisa kami antar ke rumah.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Setiap rangkaian, " }, { text: "satu standar", italic: true }],
            items: [
              {
                term: "Lamaran & pengajian",
                text: "Jamuan hangat untuk pertemuan dua keluarga, dari hidangan utama hingga jajan pasar dalam tampah.",
              },
              {
                term: "Akad & pemberkatan",
                text: "Sajian yang tertata tenang untuk momen paling sakral, dengan keluarga dan tamu terdekat.",
              },
              {
                term: "Resepsi buffet & banquet",
                text: "Prasmanan skala besar yang tertata megah, dengan alur penyajian yang terjaga dari awal hingga akhir.",
              },
              {
                term: "Foodstall & live cooking",
                text: "Egg station, grill, BBQ, hingga steak — stall interaktif yang menghidupkan suasana resepsi.",
              },
              {
                term: "Intimate wedding & fine dining",
                text: "Sajian plated dengan table service untuk perayaan yang lebih personal, mulai 20 pax.",
              },
              {
                term: "Hampers & nasi keranjang",
                text: "Bingkisan untuk keluarga dan tamu yang tidak dapat hadir langsung.",
              },
            ],
          },
          {
            type: "list",
            heading: [{ text: "Venue " }, { text: "rekanan", italic: true }],
            intro:
              "Tiska adalah katering rekanan resmi di venue berikut. Untuk venue lain, kami menyesuaikan dengan kebijakan masing-masing venue, termasuk bila berlaku cover charge.",
            items: [
              {
                term: "Puri Begawan, Bogor",
                text: "Venue pernikahan di Bogor yang hanya bekerja sama dengan katering rekanannya — Tiska termasuk di dalamnya.",
              },
            ],
          },
          langkah.id,
        ],
        faq: [
          faqWaktu.id,
          faqTestFood.id,
          {
            q: "Bisakah menyusun menu sesuai adat atau tema keluarga?",
            a: "Bisa. Selain 800+ pilihan menu, tim kami dapat menyusun menu custom mengikuti tradisi, tema, maupun selera keluarga Anda, termasuk pilihan vegetarian.",
          },
          {
            q: "Apakah Tiska bisa melayani di venue yang bukan rekanan?",
            a: "Bisa. Bila venue menerapkan cover charge untuk katering luar, kami informasikan sejak awal sesuai kebijakan venue.",
          },
          faqMinimum.id,
        ],
      },
      en: {
        metaTitle: "Wedding Catering in Jakarta & Bogor | Tiska Catering",
        metaDescription:
          "Wedding catering for engagements, ceremonies, receptions, and intimate weddings across Jakarta, Bogor & Greater Jakarta. 800+ dishes, food tasting, partner caterer at Puri Begawan. Since 1980.",
        eyebrow: "Services · Weddings",
        h1: [
          { text: "Wedding catering, " },
          { text: "for a day that is yours", italic: true },
        ],
        intro:
          "We take care of the food, so you and your family can be fully present on the day.",
        blocks: [
          {
            type: "prose",
            heading: [
              { text: "Weddings in the halls of Bogor & Jakarta " },
              { text: "since 1990", italic: true },
            ],
            paragraphs: [
              "Founded in 1980 as a home kitchen, Tiska began catering large weddings in the reception halls of Bogor and Jakarta in 1990. Three generations on, the principle has not changed: food that makes every guest feel honoured, while the spotlight stays on the couple.",
              "Menus can be drawn from more than 800 dishes — Indonesian, Peranakan, Asian, Western, and Mediterranean — or designed around your theme and family traditions. It all begins with a conversation, followed by a food tasting we can deliver to your home.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Every ceremony, " }, { text: "one standard", italic: true }],
            items: [
              {
                term: "Engagement & pengajian",
                text: "A warm table for two families meeting, from main dishes to traditional snacks served on woven tampah trays.",
              },
              {
                term: "Akad & holy matrimony",
                text: "Quietly composed service for the most sacred moment, with family and closest guests.",
              },
              {
                term: "Buffet & banquet receptions",
                text: "Large-scale buffets, elegantly arranged, with service paced from the first guest to the last.",
              },
              {
                term: "Food stalls & live cooking",
                text: "Egg station, grill, BBQ, and steak — interactive stalls that bring the reception to life.",
              },
              {
                term: "Intimate weddings & fine dining",
                text: "Plated dining with table service for more personal celebrations, from 20 guests.",
              },
              {
                term: "Hampers & nasi keranjang",
                text: "Gifts for family and guests who cannot attend in person.",
              },
            ],
          },
          {
            type: "list",
            heading: [{ text: "Partner " }, { text: "venues", italic: true }],
            intro:
              "Tiska is an official partner caterer at the venues below. At other venues we follow each venue's policies, including any cover charge that applies.",
            items: [
              {
                term: "Puri Begawan, Bogor",
                text: "A wedding venue in Bogor that works only with its partner caterers — Tiska among them.",
              },
            ],
          },
          langkah.en,
        ],
        faq: [
          faqWaktu.en,
          faqTestFood.en,
          {
            q: "Can the menu follow our family's traditions or theme?",
            a: "Yes. Beyond our 800+ dishes, our team can design a custom menu around your traditions, theme, and preferences, including vegetarian options.",
          },
          {
            q: "Can Tiska cater at venues that are not partners?",
            a: "Yes. If the venue applies a cover charge for outside caterers, we will let you know from the start, in line with the venue's policy.",
          },
          faqMinimum.en,
        ],
      },
    },
  },
  {
    kind: "service",
    slug: { id: "acara-privat", en: "private-events" },
    foto: {
      src: "/galeri/perayaan-tamu.jpg",
      alt: { id: "Tamu mengambil hidangan dari meja prasmanan berhias bunga", en: "Guests serving themselves from a flower-decked buffet" },
    },
    label: { id: "Acara Privat", en: "Private Events" },
    quote: "event",
    copy: {
      id: {
        metaTitle: "Catering Acara Privat, Syukuran & Ulang Tahun | Tiska Catering",
        metaDescription:
          "Catering untuk ulang tahun, syukuran, arisan, open house, dan jamuan di rumah — Jakarta, Bogor & JaDeTaBek. Mulai 20 pax, fine dining hingga live cooking. Sejak 1980.",
        eyebrow: "Layanan · Acara Privat",
        h1: [
          { text: "Acara privat, " },
          { text: "dijamu dengan hangat", italic: true },
        ],
        intro:
          "Ulang tahun, syukuran, arisan, hingga jamuan di rumah — perayaan yang lebih dekat, dengan perhatian yang sama besarnya.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "Tuan rumah yang " }, { text: "ikut menikmati", italic: true }],
            paragraphs: [
              "Di acara keluarga, tuan rumah sering justru paling sibuk. Kami ingin sebaliknya: Anda duduk bersama tamu, sementara tim kami menata, menyajikan, dan menjaga hidangan tetap hangat hingga acara selesai.",
              "Tiska berawal dari dapur rumahan pada 1980 — dari aneka kue tampah hingga masakan untuk acara rumahan. Kehangatan itu yang kami bawa ke setiap jamuan privat, kini dengan standar layanan yang teruji di ratusan acara setiap tahun.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Perayaan yang " }, { text: "kami layani", italic: true }],
            items: [
              {
                term: "Ulang tahun & anniversary",
                text: "Dari makan malam keluarga hingga pesta dengan foodstall dan live cooking.",
              },
              {
                term: "Syukuran & tasyakuran",
                text: "Tumpeng, hidangan Nusantara, dan jajan pasar dalam tampah untuk momen penuh syukur.",
              },
              {
                term: "Arisan & jamuan sore",
                text: "Kudapan, snack, dan hidangan ringan yang tertata cantik untuk pertemuan yang santai.",
              },
              {
                term: "Open house hari raya",
                text: "Jamuan untuk tamu yang datang silih berganti, dengan hidangan yang tetap terjaga sepanjang hari.",
              },
              {
                term: "Private dinner & fine dining",
                text: "Sajian plated dengan table service untuk jamuan intim di rumah maupun venue pilihan Anda.",
              },
            ],
          },
          langkah.id,
        ],
        faq: [
          {
            q: "Apakah bisa untuk acara kecil di rumah?",
            a: "Bisa. Minimum 25 pax untuk buffet maupun meal box, dan untuk acara yang lebih intim kami dapat melayani mulai 20 pax dengan penyesuaian service charge.",
          },
          faqTestFood.id,
          faqWaktu.id,
          {
            q: "Apakah ada menu vegetarian?",
            a: "Ada. Kami menyediakan menu vegetarian, dan menu dapat disusun custom sesuai selera atau tema acara.",
          },
        ],
      },
      en: {
        metaTitle: "Private Event Catering in Jakarta & Bogor | Tiska Catering",
        metaDescription:
          "Catering for birthdays, thanksgiving gatherings, arisan, open houses, and dinners at home — Jakarta, Bogor & Greater Jakarta. From 20 guests, fine dining to live cooking. Since 1980.",
        eyebrow: "Services · Private Events",
        h1: [
          { text: "Private events, " },
          { text: "hosted with warmth", italic: true },
        ],
        intro:
          "Birthdays, thanksgivings, arisan, and dinners at home — closer celebrations, given just as much attention.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "A host who gets to " }, { text: "enjoy the day", italic: true }],
            paragraphs: [
              "At family gatherings, the host is often the busiest person in the room. We want the opposite: you sit with your guests, while our team sets up, serves, and keeps the food warm until the very end.",
              "Tiska began in a home kitchen in 1980 — from traditional cakes on tampah trays to home-style cooking for family gatherings. We bring that same warmth to every private function, now with service standards proven across hundreds of events a year.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Celebrations " }, { text: "we cater", italic: true }],
            items: [
              {
                term: "Birthdays & anniversaries",
                text: "From family dinners to parties with food stalls and live cooking.",
              },
              {
                term: "Syukuran & thanksgiving",
                text: "Tumpeng, Indonesian dishes, and traditional snacks on tampah trays for moments of gratitude.",
              },
              {
                term: "Arisan & afternoon gatherings",
                text: "Beautifully arranged snacks and light dishes for relaxed get-togethers.",
              },
              {
                term: "Festive open houses",
                text: "A table for guests who come and go, with food kept at its best throughout the day.",
              },
              {
                term: "Private dinners & fine dining",
                text: "Plated dining with table service for intimate dinners at home or at a venue of your choice.",
              },
            ],
          },
          langkah.en,
        ],
        faq: [
          {
            q: "Do you cater small gatherings at home?",
            a: "Yes. The minimum is 25 guests for buffet or meal boxes, and for more intimate gatherings we can serve from 20 guests with an adjusted service charge.",
          },
          faqTestFood.en,
          faqWaktu.en,
          {
            q: "Do you offer vegetarian menus?",
            a: "Yes. We offer vegetarian menus, and any menu can be customised to your taste or theme.",
          },
        ],
      },
    },
  },
  {
    kind: "service",
    slug: { id: "tumpeng-dan-hampers", en: "tumpeng-and-hampers" },
    foto: {
      src: "/images/foto/hampers-tiska.jpg",
      alt: { id: "Kotak hampers hijau berpita satin bertulisan TISKA berisi kue kering, dengan aksen buah beri dan pinus", en: "Green hamper boxes tied with TISKA satin ribbons, filled with cookies and set with berry and pine accents" },
    },
    label: { id: "Tumpeng & Hampers", en: "Tumpeng & Hampers" },
    quote: "event",
    copy: {
      id: {
        metaTitle: "Tumpeng, Hampers & Snack Box Premium | Tiska Catering",
        metaDescription:
          "Nasi tumpeng untuk syukuran, hampers hari raya untuk keluarga dan relasi bisnis, snack & lunch box, serta tampah jajan pasar — Jakarta, Bogor & JaDeTaBek. Sejak 1980.",
        eyebrow: "Layanan · Tumpeng, Hampers & Box",
        h1: [
          { text: "Tumpeng & hampers, " },
          { text: "tanda syukur yang tersaji", italic: true },
        ],
        intro:
          "Untuk syukuran, hari raya, dan ucapan terima kasih kepada orang-orang yang berarti — dari dapur yang memulai kisahnya dengan kue tampah pada 1980.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "Berawal dari " }, { text: "kue tampah", italic: true }],
            paragraphs: [
              "Kisah Tiska dimulai pada 1980 dengan Aneka Kue Tampah Mini yang dipasok ke katering-katering ternama di Jabodetabek. Tradisi menyajikan dalam tampah, tumpeng, dan bingkisan itu tetap menjadi bagian penting dari dapur kami hingga hari ini.",
              "Sejak 2020, hampers dan nasi keranjang kami hadir untuk keluarga, pasangan pengantin, dan perusahaan yang ingin berbagi kebahagiaan tanpa harus berkumpul di satu tempat.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Pilihan " }, { text: "sajian", italic: true }],
            items: [
              {
                term: "Nasi tumpeng",
                text: "Untuk syukuran, tasyakuran, peresmian, dan ulang tahun perusahaan — simbol rasa syukur yang tersaji penuh makna.",
              },
              {
                term: "Hampers hari raya",
                text: "Bingkisan istimewa untuk Idulfitri, Natal, Imlek, dan momen spesial lainnya.",
              },
              {
                term: "Hampers relasi bisnis",
                text: "Ucapan terima kasih perusahaan untuk klien, mitra, dan karyawan.",
              },
              {
                term: "Snack box & lunch box",
                text: "Kotak praktis dengan rasa premium khas Tiska, minimal 25 box, untuk acara maupun keseharian.",
              },
              {
                term: "Tampah jajan pasar",
                text: "Aneka jajan pasar dan hidangan tradisional dalam tampah anyaman bambu.",
              },
            ],
          },
        ],
        faq: [
          {
            q: "Berapa minimum pesanan box?",
            a: "Pesanan bentuk box minimal 25 box, dan harganya sudah termasuk pajak PB1 10%. Untuk acara di Jabodetabek, service charge dihitung terpisah.",
          },
          {
            q: "Apakah hampers bisa dikirim ke banyak alamat?",
            a: "Silakan diskusikan daftar penerima dengan tim kami melalui WhatsApp. Biaya pengiriman menyesuaikan jarak dan jumlah pesanan.",
          },
          faqWaktu.id,
        ],
      },
      en: {
        metaTitle: "Tumpeng, Hampers & Snack Boxes | Tiska Catering",
        metaDescription:
          "Tumpeng for thanksgiving, festive hampers for family and business relations, snack & lunch boxes, and traditional tampah platters — Jakarta, Bogor & Greater Jakarta. Since 1980.",
        eyebrow: "Services · Tumpeng, Hampers & Boxes",
        h1: [
          { text: "Tumpeng & hampers, " },
          { text: "gratitude, served", italic: true },
        ],
        intro:
          "For thanksgivings, festive seasons, and thank-yous to the people who matter — from a kitchen that began with traditional cakes on tampah trays in 1980.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "It began with " }, { text: "tampah cakes", italic: true }],
            paragraphs: [
              "Tiska's story began in 1980 with Aneka Kue Tampah Mini — miniature traditional cakes supplied to well-known caterers across Greater Jakarta. Serving on tampah trays, tumpeng, and gift boxes remains an important part of our kitchen today.",
              "Since 2020, our hampers and nasi keranjang have been there for families, couples, and companies who want to share their joy without gathering in one place.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "What we " }, { text: "prepare", italic: true }],
            items: [
              {
                term: "Nasi tumpeng",
                text: "For thanksgivings, inaugurations, and company anniversaries — the traditional cone of rice as a symbol of gratitude.",
              },
              {
                term: "Festive hampers",
                text: "Special hampers for Eid, Christmas, Lunar New Year, and other occasions.",
              },
              {
                term: "Corporate hampers",
                text: "A company's thank-you to clients, partners, and employees.",
              },
              {
                term: "Snack boxes & lunch boxes",
                text: "Practical boxes with Tiska's signature taste, from 25 boxes, for events and everyday needs.",
              },
              {
                term: "Tampah platters",
                text: "Traditional snacks and dishes served on woven bamboo tampah trays.",
              },
            ],
          },
        ],
        faq: [
          {
            q: "What is the minimum box order?",
            a: "Box orders start from 25 boxes, and prices already include the 10% PB1 restaurant tax. For events in Greater Jakarta, the service charge is charged separately.",
          },
          {
            q: "Can hampers be sent to multiple addresses?",
            a: "Please share your recipient list with our team on WhatsApp. Delivery fees depend on distance and order size.",
          },
          faqWaktu.en,
        ],
      },
    },
  },
  {
    kind: "service",
    slug: { id: "catering-buka-puasa", en: "iftar-catering" },
    foto: {
      src: "/galeri/korporat-bukber-lesehan.jpg",
      alt: {
        id: "Meja rendah berlapis kain dengan bantal duduk bermotif dan lentera keemasan, ditata untuk buka puasa bersama lesehan",
        en: "Low tables dressed in linen with patterned floor cushions and golden lanterns, set for a floor-seated iftar gathering",
      },
    },
    label: { id: "Katering Buka Puasa", en: "Iftar Catering" },
    showKlien: true,
    showSertifikasi: true,
    quote: "corporate",
    copy: {
      id: {
        metaTitle: "Catering Buka Puasa & Bukber Kantor di Jakarta | Tiska Catering",
        metaDescription:
          "Catering buka puasa bersama untuk kantor dan instansi di Jakarta, Bogor & JaDeTaBek: takjil, menu iftar, prasmanan, food stall, takjil box, dan nasi box. Dapur Halal & HACCP.",
        eyebrow: "Layanan · Ramadan",
        h1: [
          { text: "Catering buka puasa " },
          { text: "untuk kantor & instansi", italic: true },
        ],
        intro:
          "Takjil yang sudah tertata sebelum azan, hidangan utama yang siap saat peserta kembali dari salat, dan suasana berbuka yang tenang untuk seluruh tim Anda.",
        blocks: [
          {
            type: "prose",
            heading: [
              { text: "Satu tenggat: " },
              { text: "azan magrib", italic: true },
            ],
            paragraphs: [
              "Buka puasa bersama hanya punya satu tenggat yang tidak bisa digeser. Takjil harus sudah ada di meja sebelum azan, hidangan utama siap ketika peserta kembali dari salat magrib, dan antrean tidak boleh menumpuk di menit yang sama. Karena itu kami menyusun alur penyajian dari jadwal magrib di kota acara, lalu tim kami tiba lebih awal untuk menata.",
              "Pada Ramadan 2025, kami menyiapkan buka puasa bersama untuk Indosat, Telkomsat, dan BMW Motorrad Indonesia. Seluruh hidangan diolah di dapur kami di Bogor yang bersertifikat Halal Indonesia dan menerapkan sistem keamanan pangan HACCP.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Hidangan " }, { text: "selama Ramadan", italic: true }],
            items: [
              {
                term: "Takjil",
                text: "Kurma, kolak, biji salak, es dawet ireng, atau es kelapa muda, ditemani teh hangat — tertata sebelum azan berkumandang.",
              },
              {
                term: "Menu iftar Western",
                text: "Paket iftar berharga nett: sup, butter rice atau pasta, smoked beef brisket atau ayam panggang, salad, dan dessert.",
              },
              {
                term: "Prasmanan Nusantara & Asian",
                text: "Hidangan berkuah hangat, ayam, daging, dan sayur yang ramah lambung setelah seharian berpuasa.",
              },
              {
                term: "Food stall",
                text: "Bakwan Malang, Bakwan Toegoe, soto Betawi, soto mie Bogor, dan siomay — hangat dan akrab di lidah semua usia.",
              },
              {
                term: "Takjil box & nasi box",
                text: "Untuk kantor tanpa ruang makan bersama, pembagian takjil di gerbang kantor, atau kiriman ke masjid dan panti asuhan. Minimal 25 box.",
              },
              {
                term: "Buka puasa bersama anak yatim",
                text: "Menu yang akrab untuk anak-anak, sambal disajikan terpisah, dan alur acara yang selesai tidak terlalu malam.",
              },
            ],
          },
          {
            type: "steps",
            heading: [{ text: "Alur di " }, { text: "hari acara", italic: true }],
            items: [
              {
                term: "Tiba & menata",
                text: "Tim tiba satu sampai dua jam sebelum magrib untuk menata meja saji, takjil, dan stall. Hidangan tetap tertutup sampai waktunya.",
              },
              {
                term: "Takjil tersaji",
                text: "Takjil dan minuman sudah di meja atau di tangan peserta sebelum azan, bukan baru dibagikan saat azan berkumandang.",
              },
              {
                term: "Hidangan utama dibuka",
                text: "Prasmanan dan stall siap ketika peserta kembali dari salat magrib, sehingga antrean tidak menumpuk.",
              },
              {
                term: "Ramah tamah",
                text: "Hidangan dijaga dan diisi ulang selama acara. Standar layanan kami enam jam, termasuk persiapan dan penutupan.",
              },
            ],
          },
          {
            type: "prose",
            heading: [
              { text: "Setelah Ramadan: " },
              { text: "hampers & halal bihalal", italic: true },
            ],
            paragraphs: [
              "Rangkaian Ramadan di kantor biasanya berlanjut ke hampers Lebaran untuk klien dan mitra, lalu halal bihalal setelah cuti bersama. Hampers Lebaran kami — kue kering dalam toples, nasi kebuli, ketupat opor, dan Hampers Sedandang — dibuka dalam masa pre-order menjelang hari raya.",
              "Halal bihalal kantor umumnya digelar satu sampai lima minggu setelah Lebaran, ketika jadwal vendor dan venue cepat terisi. Buka puasa bersama, hampers, dan halal bihalal dapat direncanakan sekaligus dalam satu pembicaraan.",
            ],
          },
        ],
        faq: [
          {
            q: "Kapan sebaiknya memesan catering buka puasa?",
            a: "Sejak Januari untuk acara besar. Ramadan 2027 diperkirakan dimulai sekitar 8–9 Februari, dan tanggal favorit di pertengahan Ramadan cepat terisi. Untuk acara besar, konfirmasi paling lambat H-30.",
          },
          {
            q: "Jam berapa tim katering tiba untuk acara buka puasa?",
            a: "Satu sampai dua jam sebelum magrib, agar takjil dan hidangan utama tertata sebelum azan. Hidangan baik disantap dalam empat jam sejak tersaji.",
          },
          faqMinimum.id,
          {
            q: "Apakah ada pilihan takjil box untuk dibagikan?",
            a: "Ada. Takjil box berisi kurma, hidangan manis dalam cup tertutup, kue, dan air mineral, minimal 25 box. Perubahan jumlah dapat dilakukan paling lambat H-2 sebelum pengiriman pada jam kantor.",
          },
          {
            q: "Apakah dapur Tiska bersertifikat halal?",
            a: "Ya. Setiap hidangan diolah di dapur bersertifikat Halal Indonesia yang menerapkan sistem keamanan pangan HACCP.",
          },
          faqTestFood.id,
        ],
      },
      en: {
        metaTitle: "Iftar Catering for Offices in Jakarta | Tiska Catering",
        metaDescription:
          "Iftar catering for companies and institutions in Jakarta, Bogor & Greater Jakarta: takjil, iftar menus, buffets, food stalls, takjil boxes, and meal boxes. Halal & HACCP kitchen.",
        eyebrow: "Services · Ramadan",
        h1: [
          { text: "Iftar catering " },
          { text: "for offices & institutions", italic: true },
        ],
        intro:
          "Takjil laid out before the call to prayer, a main spread ready as guests return from maghrib, and a calm, unhurried iftar for your whole team.",
        blocks: [
          {
            type: "prose",
            heading: [
              { text: "One deadline: " },
              { text: "the maghrib call", italic: true },
            ],
            paragraphs: [
              "An iftar has one deadline that never moves. Takjil must be on the tables before the call to prayer, the main spread must be ready as guests return from maghrib prayer, and queues must not build up all at once. We plan the service around the maghrib time in your city, and our team arrives early to set up.",
              "During Ramadan 2025 we catered iftar gatherings for Indosat, Telkomsat, and BMW Motorrad Indonesia. Every dish is prepared in our Bogor kitchen, which is Halal Indonesia certified and applies the HACCP food safety system.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Food " }, { text: "for Ramadan", italic: true }],
            items: [
              {
                term: "Takjil",
                text: "Dates, kolak, biji salak, es dawet ireng, or young coconut ice, with hot tea — set out before the call to prayer.",
              },
              {
                term: "Western iftar menu",
                text: "A nett-priced iftar package: soup, butter rice or pasta, smoked beef brisket or oven-baked chicken, salad, and dessert.",
              },
              {
                term: "Indonesian & Asian buffet",
                text: "Warm broths, chicken, beef, and vegetables that are gentle after a full day of fasting.",
              },
              {
                term: "Food stalls",
                text: "Bakwan Malang, Bakwan Toegoe, soto Betawi, soto mie Bogor, and siomay — warm, familiar food for every age.",
              },
              {
                term: "Takjil boxes & meal boxes",
                text: "For offices without a shared dining space, takjil handed out at the office gate, or deliveries to mosques and orphanages. Minimum 25 boxes.",
              },
              {
                term: "Iftar with orphaned children",
                text: "Child-friendly menus, sambal served on the side, and a programme that ends at a reasonable hour.",
              },
            ],
          },
          {
            type: "steps",
            heading: [{ text: "On the " }, { text: "day", italic: true }],
            items: [
              {
                term: "Arrival & set-up",
                text: "Our team arrives one to two hours before maghrib to set up the buffet, takjil, and stalls. Dishes stay covered until it is time.",
              },
              {
                term: "Takjil served",
                text: "Takjil and drinks are on the tables or in guests' hands before the call to prayer, not handed out as it sounds.",
              },
              {
                term: "Main spread opens",
                text: "The buffet and stalls are ready as guests return from maghrib prayer, so queues stay short.",
              },
              {
                term: "Gathering",
                text: "Dishes are tended and replenished throughout. Our standard service runs six hours, including set-up and close.",
              },
            ],
          },
          {
            type: "prose",
            heading: [
              { text: "After Ramadan: " },
              { text: "hampers & halal bihalal", italic: true },
            ],
            paragraphs: [
              "Ramadan at the office usually continues with Eid hampers for clients and partners, then a halal bihalal gathering after the collective leave. Our Eid hampers — cookies in jars, nasi kebuli, ketupat opor, and Sedandang hampers — open for pre-order ahead of the holiday.",
              "Office halal bihalal gatherings are usually held one to five weeks after Eid, when caterers and venues book up quickly. Iftar, hampers, and halal bihalal can all be planned in a single conversation.",
            ],
          },
        ],
        faq: [
          {
            q: "When should we book iftar catering?",
            a: "From January for large events. Ramadan 2027 is expected to begin around 8–9 February, and popular mid-Ramadan dates fill quickly. For large events, confirm at least 30 days ahead.",
          },
          {
            q: "What time does the catering team arrive for an iftar?",
            a: "One to two hours before maghrib, so takjil and the main spread are ready before the call to prayer. Food is best enjoyed within four hours of being served.",
          },
          faqMinimum.en,
          {
            q: "Do you offer takjil boxes for giving out?",
            a: "Yes. A takjil box holds dates, a sweet dish in a sealed cup, a cake, and mineral water, with a minimum of 25 boxes. Quantities can be changed up to two days before delivery during office hours.",
          },
          {
            q: "Is Tiska's kitchen halal certified?",
            a: "Yes. Every dish is prepared in a Halal Indonesia certified kitchen that applies the HACCP food safety system.",
          },
          faqTestFood.en,
        ],
      },
    },
  },
];

// ─── Halaman area ───────────────────────────────────────────────────────────

export const areas: Landing[] = [
  {
    kind: "area",
    slug: { id: "jakarta", en: "jakarta" },
    foto: {
      src: "/galeri/prasmanan-deret.jpg",
      alt: { id: "Deretan chafing dish, tumpukan piring, dan rangkaian bunga di meja prasmanan", en: "A row of chafing dishes, stacked plates and flowers along the buffet table" },
    },
    label: { id: "Jakarta", en: "Jakarta" },
    showKlien: true,
    quote: "corporate",
    copy: {
      id: {
        metaTitle: "Catering Premium Jakarta — Korporat & Pernikahan | Tiska Catering",
        metaDescription:
          "Catering premium di Jakarta untuk acara kantor, gala, pernikahan, dan acara privat — Jakarta Selatan, Pusat, Barat, Timur & Utara. Dikirim dari dapur kami di Bogor. Sejak 1980.",
        eyebrow: "Area Layanan · Jakarta",
        h1: [{ text: "Catering premium " }, { text: "di Jakarta", italic: true }],
        intro:
          "Sebagian besar klien kami berada di Jakarta — dari kantor pusat perusahaan hingga keluarga yang merayakan momen pentingnya.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "Dekat dengan " }, { text: "klien Jakarta", italic: true }],
            paragraphs: [
              "Berdiri di Bogor pada 1980, Tiska melayani pernikahan dan acara di gedung-gedung Jakarta sejak 1990. Semua hidangan disiapkan di dapur kami di Bogor, lalu dikirim dengan pengemasan dan logistik yang menjaga kesegarannya sampai di lokasi acara.",
              "Kami melayani seluruh wilayah Jakarta — dari kawasan perkantoran Sudirman, Kuningan, dan TB Simatupang hingga hunian di Jakarta Selatan, Pusat, Barat, Timur, dan Utara.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Yang paling sering " }, { text: "kami layani di Jakarta", italic: true }],
            items: [
              {
                term: "Acara kantor & institusi",
                text: "Rapat, training, seminar, launching, hingga gala dinner di kantor, hotel, dan convention center.",
              },
              {
                term: "Pernikahan",
                text: "Akad, resepsi buffet & banquet, hingga intimate wedding dengan fine dining.",
              },
              {
                term: "Acara privat",
                text: "Ulang tahun, syukuran, arisan, dan open house di rumah maupun venue pilihan.",
              },
              {
                term: "Prasmanan & nasi box",
                text: "Prasmanan (buffet) untuk jamuan besar, serta nasi box dan snack box untuk rapat dan acara harian kantor.",
              },
              {
                term: "Hampers",
                text: "Tumpeng dan hampers untuk klien serta relasi bisnis.",
              },
            ],
          },
          langkah.id,
        ],
        faq: [
          {
            q: "Apakah katering Tiska halal?",
            a: "Ya. Seluruh hidangan diolah di dapur bersertifikat Halal Indonesia yang menerapkan sistem keamanan pangan HACCP — termasuk untuk pesanan yang dikirim ke Jakarta.",
          },
          {
            q: "Apakah Tiska melayani seluruh Jakarta?",
            a: "Ya. Kami melayani seluruh wilayah Jakarta dan Jabodetabek. Biaya pengiriman menyesuaikan jarak lokasi acara dan jumlah pesanan.",
          },
          {
            q: "Dari mana hidangan untuk Jakarta disiapkan?",
            a: "Dari dapur kami di Bogor, dengan pengemasan dan logistik yang menjaga hidangan tetap segar dan higienis.",
          },
          faqTestFood.id,
          faqWaktu.id,
        ],
      },
      en: {
        metaTitle: "Premium Catering in Jakarta — Corporate & Weddings | Tiska Catering",
        metaDescription:
          "Premium catering in Jakarta for office events, galas, weddings, and private functions — South, Central, West, East & North Jakarta. Delivered from our kitchen in Bogor. Since 1980.",
        eyebrow: "Service Area · Jakarta",
        h1: [{ text: "Premium catering " }, { text: "in Jakarta", italic: true }],
        intro:
          "Most of our clients are in Jakarta — from corporate headquarters to families celebrating their most important moments.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "Close to our " }, { text: "Jakarta clients", italic: true }],
            paragraphs: [
              "Founded in Bogor in 1980, Tiska has catered weddings and events in Jakarta's reception halls since 1990. Every dish is prepared in our kitchen in Bogor, then delivered with packaging and logistics that keep it fresh all the way to the venue.",
              "We serve all of Jakarta — from the business districts of Sudirman, Kuningan, and TB Simatupang to homes across South, Central, West, East, and North Jakarta.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "What we cater " }, { text: "most in Jakarta", italic: true }],
            items: [
              {
                term: "Corporate & institutional events",
                text: "Meetings, trainings, seminars, launches, and gala dinners at offices, hotels, and convention centres.",
              },
              {
                term: "Weddings",
                text: "Ceremonies, buffet and banquet receptions, and intimate weddings with fine dining.",
              },
              {
                term: "Private events",
                text: "Birthdays, thanksgivings, arisan, and open houses at home or at a venue of your choice.",
              },
              {
                term: "Hampers & boxes",
                text: "Snack boxes, lunch boxes, tumpeng, and hampers for clients and business relations.",
              },
            ],
          },
          langkah.en,
        ],
        faq: [
          {
            q: "Does Tiska cover all of Jakarta?",
            a: "Yes. We serve all of Jakarta and Greater Jakarta. Delivery fees depend on the distance to the venue and the size of the order.",
          },
          {
            q: "Where is the food for Jakarta prepared?",
            a: "In our kitchen in Bogor, with packaging and logistics that keep every dish fresh and hygienic.",
          },
          faqTestFood.en,
          faqWaktu.en,
        ],
      },
    },
  },
  {
    kind: "area",
    slug: { id: "bogor", en: "bogor" },
    foto: {
      src: "/galeri/pernikahan-taman.jpg",
      alt: { id: "Meja bundar bertaplak putih dan kursi kayu di bawah tenda kain, pernikahan di taman", en: "Round tables with white linen and wooden chairs under fabric canopies at a garden wedding" },
    },
    label: { id: "Bogor", en: "Bogor" },
    showSertifikasi: true,
    quote: "event",
    copy: {
      id: {
        metaTitle: "Catering Bogor sejak 1980 — Pernikahan & Korporat | Tiska Catering",
        metaDescription:
          "Catering di Kota & Kabupaten Bogor sejak 1980 — pernikahan, acara kantor, syukuran, tumpeng & hampers. Dapur pusat di Tanah Sereal, rekanan resmi Puri Begawan.",
        eyebrow: "Area Layanan · Bogor",
        h1: [{ text: "Catering di Bogor, " }, { text: "sejak 1980", italic: true }],
        intro:
          "Bogor adalah rumah kami. Di sinilah tiga generasi Tiska memasak untuk perayaan keluarga, pernikahan, dan acara kantor.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "Dari dapur rumahan " }, { text: "di Bogor", italic: true }],
            paragraphs: [
              "Tiska dirintis pada 1980 oleh Ibu Sri Kadarwati (Ibu Titiek) bersama (alm.) Drg. Hari Poernomo, berawal dari Aneka Kue Tampah Mini. Satu dekade kemudian, kami mulai melayani pernikahan besar di gedung-gedung Bogor. Dapur pusat kami tetap di Kota Bogor — Jl. Julang 1 No. 3, Tanah Sereal.",
              "Dekat dengan dapur berarti hidangan tiba lebih cepat dan tim kami mengenal venue-venue di Bogor dengan baik — dari gedung pernikahan, hotel, hingga rumah keluarga.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Venue " }, { text: "rekanan", italic: true }],
            intro:
              "Tiska adalah katering rekanan resmi di Puri Begawan. Di venue lain, kami menyesuaikan dengan kebijakan masing-masing venue.",
            items: [
              {
                term: "Puri Begawan",
                text: "Venue pernikahan di Bogor yang hanya bekerja sama dengan katering rekanannya — Tiska termasuk di dalamnya.",
              },
            ],
          },
          {
            type: "list",
            heading: [{ text: "Yang kami layani " }, { text: "di Bogor", italic: true }],
            items: [
              {
                term: "Pernikahan",
                text: "Lamaran, akad, dan resepsi buffet maupun banquet di gedung, hotel, dan rumah.",
              },
              {
                term: "Acara kantor & instansi",
                text: "Rapat, training, seminar, dan perayaan perusahaan maupun instansi pemerintahan.",
              },
              {
                term: "Syukuran & acara keluarga",
                text: "Tumpeng, tampah jajan pasar, dan hidangan Nusantara untuk momen penuh syukur.",
              },
              {
                term: "Hampers & box",
                text: "Snack box, lunch box, dan hampers hari raya.",
              },
            ],
          },
        ],
        faq: [
          {
            q: "Di mana lokasi dapur Tiska di Bogor?",
            a: "Dapur pusat kami berada di Jl. Julang 1 No. 3, Tanah Sereal, Kota Bogor.",
          },
          {
            q: "Apakah melayani Kabupaten Bogor?",
            a: "Ya. Kami melayani Kota dan Kabupaten Bogor, termasuk Sentul, Cibinong, dan sekitarnya.",
          },
          faqTestFood.id,
          faqMinimum.id,
        ],
      },
      en: {
        metaTitle: "Catering in Bogor since 1980 — Weddings & Corporate | Tiska Catering",
        metaDescription:
          "Catering across Bogor city and regency since 1980 — weddings, office events, thanksgivings, tumpeng & hampers. Central kitchen in Tanah Sereal, official partner caterer at Puri Begawan.",
        eyebrow: "Service Area · Bogor",
        h1: [{ text: "Catering in Bogor, " }, { text: "since 1980", italic: true }],
        intro:
          "Bogor is home. This is where three generations of Tiska have cooked for family celebrations, weddings, and office events.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "From a home kitchen " }, { text: "in Bogor", italic: true }],
            paragraphs: [
              "Tiska was founded in 1980 by Ibu Sri Kadarwati (Ibu Titiek) and the late Drg. Hari Poernomo, beginning with Aneka Kue Tampah Mini. A decade later, we began catering large weddings in Bogor's reception halls. Our central kitchen remains in Bogor — Jl. Julang 1 No. 3, Tanah Sereal.",
              "Being close to our kitchen means food arrives sooner, and our team knows Bogor's venues well — from wedding halls and hotels to family homes.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Partner " }, { text: "venues", italic: true }],
            intro:
              "Tiska is an official partner caterer at Puri Begawan. At other venues, we follow each venue's policies.",
            items: [
              {
                term: "Puri Begawan",
                text: "A wedding venue in Bogor that works only with its partner caterers — Tiska among them.",
              },
            ],
          },
          {
            type: "list",
            heading: [{ text: "What we cater " }, { text: "in Bogor", italic: true }],
            items: [
              {
                term: "Weddings",
                text: "Engagements, ceremonies, and buffet or banquet receptions at halls, hotels, and homes.",
              },
              {
                term: "Office & institutional events",
                text: "Meetings, trainings, seminars, and celebrations for companies and government institutions.",
              },
              {
                term: "Thanksgivings & family gatherings",
                text: "Tumpeng, tampah platters, and Indonesian dishes for moments of gratitude.",
              },
              {
                term: "Hampers & boxes",
                text: "Snack boxes, lunch boxes, and festive hampers.",
              },
            ],
          },
        ],
        faq: [
          {
            q: "Where is Tiska's kitchen in Bogor?",
            a: "Our central kitchen is at Jl. Julang 1 No. 3, Tanah Sereal, Bogor City.",
          },
          {
            q: "Do you serve Bogor Regency?",
            a: "Yes. We serve both Bogor City and Bogor Regency, including Sentul, Cibinong, and the surrounding area.",
          },
          faqTestFood.en,
          faqMinimum.en,
        ],
      },
    },
  },
  {
    kind: "area",
    slug: { id: "tangerang-selatan", en: "tangerang-selatan" },
    foto: {
      src: "/galeri/pernikahan-rumah-kaca.jpg",
      alt: { id: "Lorong pelaminan berhias bunga di dalam venue beratap kaca", en: "A flower-lined aisle inside a glass-roofed wedding venue" },
    },
    label: { id: "Bintaro, BSD & Tangsel", en: "Bintaro, BSD & South Tangerang" },
    quote: "event",
    copy: {
      id: {
        metaTitle: "Catering Bintaro, BSD & Tangerang Selatan | Tiska Catering",
        metaDescription:
          "Catering premium di Bintaro, BSD, Alam Sutera & Tangerang Selatan — acara kantor, pernikahan, dan acara privat. Dikirim dari dapur kami di Bogor. Sejak 1980.",
        eyebrow: "Area Layanan · Tangerang Selatan",
        h1: [
          { text: "Catering Bintaro, BSD " },
          { text: "& Tangerang Selatan", italic: true },
        ],
        intro:
          "Klien kami di Bintaro, BSD, dan Tangerang Selatan dilayani dari dapur Tiska di Bogor — dapur yang sama yang menjaga rasa tiga generasi sejak 1980.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "Satu dapur, " }, { text: "satu standar", italic: true }],
            paragraphs: [
              "Semua hidangan Tiska disiapkan di dapur kami di Bogor, lalu dikirim ke Bintaro, BSD, Alam Sutera, Pamulang, maupun Ciputat dengan pengemasan dan logistik yang menjaga kesegarannya.",
              "Standarnya sama untuk setiap pesanan — resep tiga generasi, dapur bersertifikat Halal, dan sistem keamanan pangan HACCP.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Yang kami layani " }, { text: "di Tangerang Selatan", italic: true }],
            items: [
              {
                term: "Acara kantor",
                text: "Rapat, training, gathering, dan launching di kawasan perkantoran BSD, Alam Sutera, dan Bintaro.",
              },
              {
                term: "Pernikahan",
                text: "Akad, resepsi, dan intimate wedding di gedung, hotel, maupun rumah.",
              },
              {
                term: "Acara privat",
                text: "Ulang tahun, syukuran, arisan, dan open house.",
              },
              {
                term: "Hampers & box",
                text: "Snack box, lunch box, tumpeng, dan hampers hari raya.",
              },
            ],
          },
          langkah.id,
        ],
        faq: [
          {
            q: "Area mana saja di Tangerang Selatan yang dilayani?",
            a: "Bintaro, BSD, Alam Sutera, Pamulang, Ciputat, serta Jakarta bagian selatan dan barat — dan tentu seluruh Jabodetabek.",
          },
          faqTestFood.id,
          faqMinimum.id,
        ],
      },
      en: {
        metaTitle: "Catering in Bintaro, BSD & South Tangerang | Tiska Catering",
        metaDescription:
          "Premium catering in Bintaro, BSD, Alam Sutera & South Tangerang — office events, weddings, and private functions. Delivered from our kitchen in Bogor. Since 1980.",
        eyebrow: "Service Area · South Tangerang",
        h1: [
          { text: "Catering in Bintaro, BSD " },
          { text: "& South Tangerang", italic: true },
        ],
        intro:
          "Our clients in Bintaro, BSD, and South Tangerang are served from Tiska's kitchen in Bogor — the same kitchen that has kept three generations of flavour since 1980.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "One kitchen, " }, { text: "one standard", italic: true }],
            paragraphs: [
              "Every Tiska dish is prepared in our kitchen in Bogor, then delivered to Bintaro, BSD, Alam Sutera, Pamulang, or Ciputat with packaging and logistics that keep it fresh.",
              "The same standard for every order — three generations of recipes, a Halal-certified kitchen, and the HACCP food safety system.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "What we cater " }, { text: "in South Tangerang", italic: true }],
            items: [
              {
                term: "Office events",
                text: "Meetings, trainings, gatherings, and launches across the BSD, Alam Sutera, and Bintaro business districts.",
              },
              {
                term: "Weddings",
                text: "Ceremonies, receptions, and intimate weddings at halls, hotels, or homes.",
              },
              {
                term: "Private events",
                text: "Birthdays, thanksgivings, arisan, and open houses.",
              },
              {
                term: "Hampers & boxes",
                text: "Snack boxes, lunch boxes, tumpeng, and festive hampers.",
              },
            ],
          },
          langkah.en,
        ],
        faq: [
          {
            q: "Which areas in South Tangerang do you serve?",
            a: "Bintaro, BSD, Alam Sutera, Pamulang, Ciputat, and south and west Jakarta — as well as all of Greater Jakarta.",
          },
          faqTestFood.en,
          faqMinimum.en,
        ],
      },
    },
  },
  {
    kind: "area",
    slug: { id: "depok-bekasi", en: "depok-bekasi" },
    foto: {
      src: "/galeri/korporat-plating.jpg",
      alt: { id: "Piring berisi nasi, sate, dan lauk di atas daun pisang, siap diantar ke meja tamu", en: "Plates of rice, satay and sides on banana leaf, ready to be served to guests" },
    },
    label: { id: "Depok & Bekasi", en: "Depok & Bekasi" },
    quote: "corporate",
    copy: {
      id: {
        metaTitle: "Catering Depok & Bekasi — Korporat & Pernikahan | Tiska Catering",
        metaDescription:
          "Catering premium di Depok dan Bekasi untuk acara kantor, kawasan industri, pernikahan, dan acara privat. Halal & HACCP, 800+ pilihan menu, test food. Sejak 1980.",
        eyebrow: "Area Layanan · Depok & Bekasi",
        h1: [{ text: "Catering di Depok " }, { text: "& Bekasi", italic: true }],
        intro:
          "Untuk kantor, kampus, kawasan industri, dan keluarga di Depok dan Bekasi — dengan standar yang sama seperti di Jakarta dan Bogor.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "Satu standar " }, { text: "di seluruh JaDeTaBek", italic: true }],
            paragraphs: [
              "Depok berada di jalur antara dapur pusat kami di Bogor dan Jakarta, sementara Bekasi dengan kawasan perkantoran dan industrinya membutuhkan katering yang tepat waktu untuk skala besar. Dengan lebih dari 8.000 pesanan setiap bulan, kami terbiasa menyiapkan hidangan dalam jumlah besar tanpa mengorbankan rasa.",
              "Setiap pesanan diolah di dapur bersertifikat Halal dengan sistem keamanan pangan HACCP, lalu dikirim dengan pengemasan yang menjaga hidangan tetap segar dan higienis.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Yang kami layani " }, { text: "di Depok & Bekasi", italic: true }],
            items: [
              {
                term: "Kantor & kawasan industri",
                text: "Rapat, training, family day, dan katering harian untuk karyawan.",
              },
              {
                term: "Kampus & institusi",
                text: "Seminar, wisuda, dan acara resmi dengan jamuan buffet maupun box.",
              },
              {
                term: "Pernikahan",
                text: "Lamaran, akad, dan resepsi di gedung, hotel, maupun rumah.",
              },
              {
                term: "Acara privat",
                text: "Ulang tahun, syukuran, arisan, dan open house.",
              },
            ],
          },
          langkah.id,
        ],
        faq: [
          {
            q: "Apakah ada biaya pengiriman ke Depok dan Bekasi?",
            a: "Ya, biaya pengiriman berlaku untuk seluruh area dan disesuaikan dengan jarak lokasi acara serta jumlah pesanan.",
          },
          faqMinimum.id,
          faqTestFood.id,
          faqWaktu.id,
        ],
      },
      en: {
        metaTitle: "Catering in Depok & Bekasi — Corporate & Weddings | Tiska Catering",
        metaDescription:
          "Premium catering in Depok and Bekasi for office events, industrial estates, weddings, and private functions. Halal & HACCP, 800+ dishes, food tasting. Since 1980.",
        eyebrow: "Service Area · Depok & Bekasi",
        h1: [{ text: "Catering in Depok " }, { text: "& Bekasi", italic: true }],
        intro:
          "For offices, campuses, industrial estates, and families in Depok and Bekasi — to the same standard as in Jakarta and Bogor.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "One standard " }, { text: "across Greater Jakarta", italic: true }],
            paragraphs: [
              "Depok sits between our central kitchen in Bogor and Jakarta, while Bekasi, with its business and industrial districts, needs catering that is punctual at scale. With more than 8,000 orders every month, we are used to preparing large volumes without compromising on taste.",
              "Every order is prepared in a Halal-certified kitchen with the HACCP food safety system, then delivered in packaging that keeps food fresh and hygienic.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "What we cater " }, { text: "in Depok & Bekasi", italic: true }],
            items: [
              {
                term: "Offices & industrial estates",
                text: "Meetings, trainings, family days, and daily meals for employees.",
              },
              {
                term: "Campuses & institutions",
                text: "Seminars, graduations, and official events with buffets or boxed meals.",
              },
              {
                term: "Weddings",
                text: "Engagements, ceremonies, and receptions at halls, hotels, or homes.",
              },
              {
                term: "Private events",
                text: "Birthdays, thanksgivings, arisan, and open houses.",
              },
            ],
          },
          langkah.en,
        ],
        faq: [
          {
            q: "Is there a delivery fee to Depok and Bekasi?",
            a: "Yes, delivery fees apply to all areas and depend on the distance to the venue and the size of the order.",
          },
          faqMinimum.en,
          faqTestFood.en,
          faqWaktu.en,
        ],
      },
    },
  },
  {
    kind: "area",
    slug: { id: "sentul-cibinong", en: "sentul-cibinong" },
    foto: {
      src: "/galeri/dapur-tenda.jpg",
      alt: { id: "Kru Tiska menata ratusan piring di meja panjang dalam tenda saji", en: "The Tiska crew plating hundreds of dishes along a long table in the service tent" },
    },
    label: { id: "Sentul & Cibinong", en: "Sentul & Cibinong" },
    quote: "event",
    copy: {
      id: {
        metaTitle: "Catering Sentul & Cibinong — Pernikahan & Acara | Tiska Catering",
        metaDescription:
          "Catering di Sentul dan Cibinong untuk pernikahan, acara kantor, gathering, dan acara keluarga — dekat dari dapur pusat Tiska di Bogor. Halal & HACCP, sejak 1980.",
        eyebrow: "Area Layanan · Sentul & Cibinong",
        h1: [{ text: "Catering di Sentul " }, { text: "& Cibinong", italic: true }],
        intro:
          "Dekat dari dapur pusat kami di Bogor — untuk pernikahan, gathering, dan acara keluarga di Sentul, Cibinong, dan sekitarnya.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "Tetangga " }, { text: "dapur kami", italic: true }],
            paragraphs: [
              "Sentul dan Cibinong berada tak jauh dari dapur pusat Tiska di Kota Bogor. Kedekatan ini memudahkan kami menyiapkan acara di venue-venue Sentul yang dikelilingi alam, maupun di perkantoran dan perumahan di Cibinong.",
              "Dari acara kantor dan gathering di luar kota hingga pernikahan dan syukuran keluarga, kami membawa standar yang sama: resep tiga generasi, dapur bersertifikat Halal, dan tim yang menjaga alur hidangan dari awal hingga akhir.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Yang kami layani " }, { text: "di Sentul & Cibinong", italic: true }],
            items: [
              {
                term: "Pernikahan",
                text: "Resepsi buffet, banquet, dan intimate wedding, termasuk di venue terbuka.",
              },
              {
                term: "Gathering & outing kantor",
                text: "Foodstall, live cooking — grill, BBQ, steak — dan jamuan untuk acara di luar kantor.",
              },
              {
                term: "Acara instansi",
                text: "Rapat dan acara resmi instansi di kawasan pemerintahan Kabupaten Bogor.",
              },
              {
                term: "Acara keluarga",
                text: "Syukuran, ulang tahun, dan arisan dengan tumpeng maupun tampah jajan pasar.",
              },
            ],
          },
          langkah.id,
        ],
        faq: [
          {
            q: "Seberapa jauh dari dapur Tiska?",
            a: "Sentul dan Cibinong termasuk wilayah terdekat dari dapur pusat kami di Kota Bogor.",
          },
          faqMinimum.id,
          faqTestFood.id,
        ],
      },
      en: {
        metaTitle: "Catering in Sentul & Cibinong — Weddings & Events | Tiska Catering",
        metaDescription:
          "Catering in Sentul and Cibinong for weddings, office events, gatherings, and family celebrations — close to Tiska's central kitchen in Bogor. Halal & HACCP, since 1980.",
        eyebrow: "Service Area · Sentul & Cibinong",
        h1: [{ text: "Catering in Sentul " }, { text: "& Cibinong", italic: true }],
        intro:
          "Close to our central kitchen in Bogor — for weddings, gatherings, and family celebrations in Sentul, Cibinong, and the surrounding area.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "Neighbours of " }, { text: "our kitchen", italic: true }],
            paragraphs: [
              "Sentul and Cibinong are a short distance from Tiska's central kitchen in Bogor. That proximity makes it easy for us to cater at Sentul's nature-surrounded venues, as well as at offices and homes in Cibinong.",
              "From company gatherings out of town to weddings and family thanksgivings, we bring the same standards: three generations of recipes, a Halal-certified kitchen, and a team that paces the service from start to finish.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "What we cater " }, { text: "in Sentul & Cibinong", italic: true }],
            items: [
              {
                term: "Weddings",
                text: "Buffet, banquet, and intimate wedding receptions, including at open-air venues.",
              },
              {
                term: "Company gatherings & outings",
                text: "Food stalls, live cooking — grill, BBQ, steak — and receptions for off-site events.",
              },
              {
                term: "Institutional events",
                text: "Meetings and official events in Bogor Regency's government district.",
              },
              {
                term: "Family celebrations",
                text: "Thanksgivings, birthdays, and arisan with tumpeng or tampah platters.",
              },
            ],
          },
          langkah.en,
        ],
        faq: [
          {
            q: "How far is it from Tiska's kitchen?",
            a: "Sentul and Cibinong are among the closest areas to our central kitchen in Bogor.",
          },
          faqMinimum.en,
          faqTestFood.en,
        ],
      },
    },
  },
  // ─── Wilayah Jakarta (4 Des 2026, permintaan Rama "halaman per area cakupan") ──
  // Tiap halaman wajib punya isi khas wilayahnya (kawasan, jenis acara, logistik)
  // — bukan salinan dengan nama kota diganti (doorway page = dihukum Google).
  // Fakta jalur/kawasan = geografi umum; klaim Tiska hanya yang ada di lib/content.ts.
  {
    kind: "area",
    induk: "jakarta",
    slug: { id: "jakarta-selatan", en: "south-jakarta" },
    foto: {
      src: "/galeri/dapur-plating.jpg",
      alt: { id: "Chef Tiska bertopi putih menata hidangan pembuka di deretan piring", en: "Tiska chefs in white toques plating starters along a row of plates" },
    },
    label: { id: "Jakarta Selatan", en: "South Jakarta" },
    showKlien: true,
    quote: "corporate",
    copy: {
      id: {
        metaTitle: "Catering Kantor & Acara di Jakarta Selatan | Tiska Catering",
        metaDescription:
          "Catering untuk kantor di SCBD, Kuningan, TB Simatupang, serta acara keluarga di Kebayoran, Pondok Indah & Kemang. Halal & HACCP, test food diantar.",
        eyebrow: "Area Layanan · Jakarta Selatan",
        h1: [{ text: "Catering di " }, { text: "Jakarta Selatan", italic: true }],
        intro:
          "Dari rapat di gedung perkantoran SCBD hingga syukuran di rumah keluarga di Kebayoran — hidangan yang tiba tepat waktu, tertata, dan tidak merepotkan tuan rumah.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "Kantor, gedung tinggi, " }, { text: "dan rumah keluarga", italic: true }],
            paragraphs: [
              "Jakarta Selatan memadukan dua jenis acara yang sangat berbeda. Di kawasan perkantoran SCBD, Mega Kuningan, Gatot Subroto, dan TB Simatupang, acara berlangsung di gedung tinggi dengan aturan akses, jadwal bongkar muat, dan waktu rapat yang ketat. Di Kebayoran Baru, Pondok Indah, Kemang, dan Cilandak, acara lebih sering digelar di rumah, dengan ruang yang perlu ditata ulang menjadi area jamuan.",
              "Hidangan disiapkan di dapur pusat kami di Bogor. Jakarta Selatan terhubung langsung lewat Tol Jagorawi dan Lingkar Luar (TB Simatupang), sehingga waktu keberangkatan bisa kami rencanakan mengikuti jam acara Anda.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Yang paling sering " }, { text: "diminta di Jakarta Selatan", italic: true }],
            items: [
              {
                term: "Rapat & coffee break di gedung kantor",
                text: "Snack box, coffee break, dan lunch box untuk rapat direksi, training, maupun town hall di lantai kantor.",
              },
              {
                term: "Peluncuran & jamuan klien",
                text: "Finger food, foodstall bertema, hingga fine dining plated untuk tamu VIP.",
              },
              {
                term: "Acara keluarga di rumah",
                text: "Syukuran, pengajian, arisan, dan ulang tahun dengan prasmanan, tumpeng, atau tampah jajan pasar.",
              },
              {
                term: "Pernikahan & lamaran",
                text: "Dari lamaran di rumah hingga resepsi buffet dan banquet di gedung atau hotel.",
              },
            ],
          },
          {
            type: "list",
            heading: [{ text: "Supaya acara di gedung kantor " }, { text: "berjalan mulus", italic: true }],
            intro: "Gedung perkantoran di Jakarta Selatan umumnya punya aturan sendiri untuk vendor. Hal-hal ini sebaiknya disiapkan sebelum hari acara.",
            items: [
              {
                term: "Izin masuk vendor",
                text: "Daftarkan nama tim dan kendaraan katering ke pengelola gedung, termasuk jam kedatangan.",
              },
              {
                term: "Loading dock & lift barang",
                text: "Pastikan jam bongkar muat dan lift barang yang boleh dipakai, agar hidangan tidak tertahan di lobi.",
              },
              {
                term: "Ruang persiapan",
                text: "Sediakan satu sudut atau pantry dekat ruang acara untuk menata hidangan sebelum disajikan.",
              },
            ],
          },
          langkah.id,
        ],
        faq: [
          {
            q: "Apakah Tiska bisa mengirim ke gedung perkantoran di SCBD atau Kuningan?",
            a: "Bisa. Kirimkan nama gedung, lantai, jam acara, dan ketentuan vendor dari pengelola gedung. Tim kami menyesuaikan jam kedatangan dengan jadwal bongkar muat gedung.",
          },
          {
            q: "Apakah melayani acara di rumah, misalnya di Pondok Indah atau Kemang?",
            a: "Ya. Untuk acara di rumah, kami membantu memperkirakan ruang meja prasmanan dan alur tamu. Bila rumah berada di kawasan dengan penjagaan, kabari petugas agar kendaraan katering bisa masuk.",
          },
          {
            q: "Apakah katering Tiska halal?",
            a: "Ya. Seluruh hidangan diolah di dapur bersertifikat Halal Indonesia yang menerapkan sistem keamanan pangan HACCP.",
          },
          faqTestFood.id,
          faqWaktu.id,
        ],
      },
      en: {
        metaTitle: "Office & Event Catering in South Jakarta | Tiska Catering",
        metaDescription:
          "Catering for offices in SCBD, Kuningan, TB Simatupang and family events in Kebayoran, Pondok Indah & Kemang. Halal & HACCP, tasting delivered.",
        eyebrow: "Service Area · South Jakarta",
        h1: [{ text: "Catering in " }, { text: "South Jakarta", italic: true }],
        intro:
          "From meetings in SCBD office towers to thanksgivings at family homes in Kebayoran — food that arrives on time, beautifully set, without burdening the host.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "Offices, towers, " }, { text: "and family homes", italic: true }],
            paragraphs: [
              "South Jakarta combines two very different kinds of events. In the business districts of SCBD, Mega Kuningan, Gatot Subroto, and TB Simatupang, events take place in high-rise buildings with access rules, loading schedules, and tight meeting times. In Kebayoran Baru, Pondok Indah, Kemang, and Cilandak, events are more often held at home, where rooms need to be rearranged into a dining area.",
              "Every dish is prepared in our central kitchen in Bogor. South Jakarta is directly connected via the Jagorawi toll road and the Outer Ring Road (TB Simatupang), so we can plan departure times around your event schedule.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Most requested " }, { text: "in South Jakarta", italic: true }],
            items: [
              {
                term: "Meetings & coffee breaks in office towers",
                text: "Snack boxes, coffee breaks, and lunch boxes for board meetings, trainings, and town halls.",
              },
              {
                term: "Launches & client receptions",
                text: "Finger food, themed food stalls, and plated fine dining for VIP guests.",
              },
              {
                term: "Family events at home",
                text: "Thanksgivings, pengajian, arisan, and birthdays with buffets, tumpeng, or tampah platters.",
              },
              {
                term: "Weddings & engagements",
                text: "From engagements at home to buffet and banquet receptions at halls or hotels.",
              },
            ],
          },
          {
            type: "list",
            heading: [{ text: "For events in office buildings " }, { text: "to run smoothly", italic: true }],
            intro: "Office buildings in South Jakarta usually have their own rules for vendors. Prepare these before the event day.",
            items: [
              {
                term: "Vendor access",
                text: "Register the catering team and vehicle with building management, including arrival time.",
              },
              {
                term: "Loading dock & service lift",
                text: "Confirm loading hours and which service lift may be used, so the food is not held up in the lobby.",
              },
              {
                term: "Preparation space",
                text: "Set aside a corner or pantry near the event room to arrange dishes before serving.",
              },
            ],
          },
          langkah.en,
        ],
        faq: [
          {
            q: "Can Tiska deliver to office towers in SCBD or Kuningan?",
            a: "Yes. Send us the building name, floor, event time, and the building's vendor requirements. Our team times its arrival with the building's loading schedule.",
          },
          {
            q: "Do you cater events at home, for example in Pondok Indah or Kemang?",
            a: "Yes. For home events we help estimate space for the buffet table and guest flow. If your home is in a gated area, let security know so the catering vehicle can enter.",
          },
          faqTestFood.en,
          faqWaktu.en,
        ],
      },
    },
  },
  {
    kind: "area",
    induk: "jakarta",
    slug: { id: "jakarta-pusat", en: "central-jakarta" },
    foto: {
      src: "/galeri/prasmanan-sate.jpg",
      alt: { id: "Sate dan sate telur puyuh di dalam chafing dish", en: "Satay and quail-egg skewers inside a chafing dish" },
    },
    label: { id: "Jakarta Pusat", en: "Central Jakarta" },
    showKlien: true,
    quote: "corporate",
    copy: {
      id: {
        metaTitle: "Catering Instansi & Kantor di Jakarta Pusat | Tiska Catering",
        metaDescription:
          "Catering untuk kementerian, instansi, dan kantor di Medan Merdeka, Thamrin, Senayan & Kemayoran. Jamuan resmi, banquet VIP, halal & HACCP.",
        eyebrow: "Area Layanan · Jakarta Pusat",
        h1: [{ text: "Catering di " }, { text: "Jakarta Pusat", italic: true }],
        intro:
          "Jakarta Pusat adalah pusat acara resmi: rapat kementerian, jamuan kenegaraan, konferensi di Senayan, hingga pameran di Kemayoran.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "Acara resmi " }, { text: "dengan protokol", italic: true }],
            paragraphs: [
              "Di sekitar Medan Merdeka, Thamrin, dan Menteng berkumpul kementerian, lembaga negara, kantor pusat BUMN, dan kedutaan. Acara di sini sering berjalan dengan protokol: susunan acara yang presisi, tamu VIP dan VVIP, serta jamuan yang harus siap tepat ketika sambutan berakhir. Di Senayan dan Kemayoran, skala acaranya lain lagi — konferensi dan pameran dengan ratusan hingga ribuan peserta.",
              "Kami terbiasa menangani fine dining dan banquet untuk tamu VIP maupun VVIP. Lembaga negara termasuk klien yang telah mempercayakan jamuan mereka kepada Tiska.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Yang paling sering " }, { text: "diminta di Jakarta Pusat", italic: true }],
            items: [
              {
                term: "Rapat & rapat kerja instansi",
                text: "Snack box, coffee break, dan makan siang untuk rapat dinas, rapat kerja, dan bimbingan teknis.",
              },
              {
                term: "Jamuan resmi & VIP",
                text: "Banquet service dan fine dining plated dengan penyajian serempak per meja.",
              },
              {
                term: "Konferensi & seminar",
                text: "Prasmanan untuk ratusan peserta dengan alur penyajian yang cepat dan tertib.",
              },
              {
                term: "Halalbihalal & perayaan kantor",
                text: "Jamuan hari besar, ulang tahun instansi, hingga tumpeng untuk peresmian.",
              },
            ],
          },
          {
            type: "list",
            heading: [{ text: "Untuk instansi " }, { text: "pemerintah", italic: true }],
            intro: "Alur administrasi instansi pemerintah berbeda dengan perusahaan swasta. Kami menyesuaikannya.",
            items: [
              {
                term: "Pembayaran setelah acara",
                text: "Instansi pemerintah dapat membayar setelah acara dengan invoice atau faktur disertai kwitansi bermaterai.",
              },
              {
                term: "Dokumen sejak awal",
                text: "Sampaikan format dokumen yang dibutuhkan bagian keuangan agar invoice dan kwitansi sesuai sejak pertama.",
              },
              {
                term: "Ketentuan venue",
                text: "Sebagian gedung dan convention center punya ketentuan untuk katering dari luar. Tanyakan ke pengelola sejak awal; kami menyesuaikan dengan kebijakan venue.",
              },
            ],
          },
          langkah.id,
        ],
        faq: [
          {
            q: "Apakah instansi pemerintah bisa membayar setelah acara?",
            a: "Bisa. Instansi pemerintah dapat membayar setelah acara dengan invoice atau faktur disertai kwitansi bermaterai. Sampaikan format dokumen yang dibutuhkan sejak awal.",
          },
          {
            q: "Apakah Tiska menangani jamuan untuk tamu VIP atau VVIP?",
            a: "Ya. Kami berpengalaman menangani fine dining dan banquet dengan standar penyajian berkelas untuk tamu VIP maupun VVIP. Untuk set menu, satu pramusaji melayani satu meja berisi lima sampai enam tamu.",
          },
          {
            q: "Apakah katering Tiska halal?",
            a: "Ya. Seluruh hidangan diolah di dapur bersertifikat Halal Indonesia yang menerapkan sistem keamanan pangan HACCP.",
          },
          faqWaktu.id,
          faqMinimum.id,
        ],
      },
      en: {
        metaTitle: "Government & Office Catering in Central Jakarta | Tiska Catering",
        metaDescription:
          "Catering for ministries, institutions, and offices around Medan Merdeka, Thamrin, Senayan & Kemayoran. Official receptions, VIP banquets, halal & HACCP.",
        eyebrow: "Service Area · Central Jakarta",
        h1: [{ text: "Catering in " }, { text: "Central Jakarta", italic: true }],
        intro:
          "Central Jakarta is where official events happen: ministry meetings, state receptions, conferences in Senayan, and exhibitions in Kemayoran.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "Official events " }, { text: "with protocol", italic: true }],
            paragraphs: [
              "Around Medan Merdeka, Thamrin, and Menteng are ministries, state institutions, state-owned enterprise headquarters, and embassies. Events here often follow protocol: a precise rundown, VIP and VVIP guests, and a meal that must be ready the moment the speeches end. In Senayan and Kemayoran the scale is different again — conferences and exhibitions with hundreds to thousands of attendees.",
              "We are experienced in fine dining and banquet service for VIP and VVIP guests. State institutions are among the clients who have entrusted their receptions to Tiska.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Most requested " }, { text: "in Central Jakarta", italic: true }],
            items: [
              {
                term: "Institutional meetings & workshops",
                text: "Snack boxes, coffee breaks, and lunches for official meetings, work meetings, and technical trainings.",
              },
              {
                term: "Official & VIP receptions",
                text: "Banquet service and plated fine dining served simultaneously at every table.",
              },
              {
                term: "Conferences & seminars",
                text: "Buffets for hundreds of attendees with fast, orderly service.",
              },
              {
                term: "Halalbihalal & office celebrations",
                text: "Holiday receptions, institutional anniversaries, and tumpeng for inaugurations.",
              },
            ],
          },
          {
            type: "list",
            heading: [{ text: "For government " }, { text: "institutions", italic: true }],
            intro: "Government administration works differently from private companies. We adapt to it.",
            items: [
              {
                term: "Payment after the event",
                text: "Government institutions may pay after the event against an invoice with a duty-stamped receipt.",
              },
              {
                term: "Documents from the start",
                text: "Tell us the document format your finance team needs so invoices and receipts are right the first time.",
              },
              {
                term: "Venue rules",
                text: "Some buildings and convention centres have rules for outside caterers. Check with management early; we follow each venue's policy.",
              },
            ],
          },
          langkah.en,
        ],
        faq: [
          {
            q: "Can government institutions pay after the event?",
            a: "Yes. Government institutions may pay after the event against an invoice with a duty-stamped receipt. Let us know the document format you need early on.",
          },
          {
            q: "Does Tiska cater for VIP or VVIP guests?",
            a: "Yes. We are experienced in fine dining and banquet service for VIP and VVIP guests. For set menus, one server attends each table of five to six guests.",
          },
          faqWaktu.en,
          faqMinimum.en,
        ],
      },
    },
  },
  {
    kind: "area",
    induk: "jakarta",
    slug: { id: "jakarta-timur", en: "east-jakarta" },
    foto: {
      src: "/galeri/korporat-bukber.jpg",
      alt: { id: "Tamu mengambil sup hangat dari tim Tiska saat buka puasa bersama di kantor", en: "Guests receiving warm soup from the Tiska team at an office iftar" },
    },
    label: { id: "Jakarta Timur", en: "East Jakarta" },
    quote: "corporate",
    copy: {
      id: {
        metaTitle: "Catering Jakarta Timur — Kantor, Industri & Keluarga | Tiska Catering",
        metaDescription:
          "Catering di Jakarta Timur: Cawang, Rawamangun, Pulogadung, Cibubur & sekitarnya. Rapat, family day, katering harian karyawan, syukuran. Halal & HACCP.",
        eyebrow: "Area Layanan · Jakarta Timur",
        h1: [{ text: "Catering di " }, { text: "Jakarta Timur", italic: true }],
        intro:
          "Jakarta Timur adalah pintu masuk dari dapur kami di Bogor — wilayah Jakarta pertama yang dilalui Tol Jagorawi.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "Paling dekat " }, { text: "dari dapur Bogor", italic: true }],
            paragraphs: [
              "Dari dapur pusat kami di Tanah Sereal, Tol Jagorawi masuk ke Jakarta lewat Cibubur, Pasar Rebo, hingga Cawang — semuanya di Jakarta Timur. Kedekatan ini memudahkan acara yang dimulai pagi, seperti rapat pukul delapan atau sarapan bersama sebelum pelatihan.",
              "Wilayahnya beragam: perkantoran dan instansi di Cawang dan sekitar Jalan MT Haryono, kawasan industri Pulogadung, kampus di Rawamangun, serta permukiman luas dari Jatinegara hingga Cibubur.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Yang paling sering " }, { text: "diminta di Jakarta Timur", italic: true }],
            items: [
              {
                term: "Kawasan industri & pabrik",
                text: "Katering harian karyawan, family day, dan perayaan perusahaan dengan nasi box atau prasmanan.",
              },
              {
                term: "Kantor & instansi",
                text: "Rapat, pelatihan, dan acara resmi dengan snack box, coffee break, dan makan siang.",
              },
              {
                term: "Kampus",
                text: "Seminar, wisuda, dan acara organisasi dengan jamuan buffet maupun box.",
              },
              {
                term: "Acara keluarga",
                text: "Syukuran, pengajian, dan arisan dengan tumpeng, tampah jajan pasar, atau prasmanan.",
              },
            ],
          },
          {
            type: "steps",
            heading: [{ text: "Katering harian " }, { text: "untuk karyawan", italic: true }],
            items: [
              {
                term: "Jumlah & jadwal",
                text: "Sampaikan perkiraan jumlah karyawan, hari kerja, dan jam makan tiap shift.",
              },
              {
                term: "Menu bergilir",
                text: "Kami menyusun menu bergilir dari masakan rumahan yang konsisten, agar karyawan tidak cepat bosan.",
              },
              {
                term: "Perubahan jumlah",
                text: "Perubahan jumlah nasi box dapat dilakukan paling lambat H-2 pada jam kantor.",
              },
              {
                term: "Batas aman",
                text: "Hidangan aman dikonsumsi hingga empat jam sejak diterima, jadi jadwal kirim kami sesuaikan dengan jam makan.",
              },
            ],
          },
        ],
        faq: [
          {
            q: "Apakah Tiska melayani katering harian untuk karyawan pabrik atau kantor?",
            a: "Ya. Kami melayani everyday meal catering dengan menu bergilir untuk karyawan. Minimum pesanan box 25 box, dan perubahan jumlah dapat dilakukan paling lambat H-2 pada jam kantor.",
          },
          {
            q: "Apakah melayani Cibubur?",
            a: "Ya. Cibubur termasuk wilayah yang dekat dengan dapur kami, baik bagian Jakarta Timur maupun yang masuk Depok dan Kabupaten Bogor.",
          },
          {
            q: "Apakah katering Tiska halal?",
            a: "Ya. Seluruh hidangan diolah di dapur bersertifikat Halal Indonesia yang menerapkan sistem keamanan pangan HACCP.",
          },
          faqTestFood.id,
          faqMinimum.id,
        ],
      },
      en: {
        metaTitle: "East Jakarta Catering — Offices, Industry & Families | Tiska Catering",
        metaDescription:
          "Catering in East Jakarta: Cawang, Rawamangun, Pulogadung, Cibubur & beyond. Meetings, family days, daily staff meals, thanksgivings. Halal & HACCP.",
        eyebrow: "Service Area · East Jakarta",
        h1: [{ text: "Catering in " }, { text: "East Jakarta", italic: true }],
        intro:
          "East Jakarta is the gateway from our kitchen in Bogor — the first part of Jakarta on the Jagorawi toll road.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "Closest " }, { text: "to our Bogor kitchen", italic: true }],
            paragraphs: [
              "From our central kitchen in Tanah Sereal, the Jagorawi toll road enters Jakarta through Cibubur, Pasar Rebo, and Cawang — all in East Jakarta. That makes early events easier, such as an 8 a.m. meeting or breakfast before a training.",
              "The area is varied: offices and institutions around Cawang and Jalan MT Haryono, the Pulogadung industrial estate, campuses in Rawamangun, and wide residential areas from Jatinegara to Cibubur.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Most requested " }, { text: "in East Jakarta", italic: true }],
            items: [
              {
                term: "Industrial estates & factories",
                text: "Daily staff meals, family days, and company celebrations with meal boxes or buffets.",
              },
              {
                term: "Offices & institutions",
                text: "Meetings, trainings, and official events with snack boxes, coffee breaks, and lunches.",
              },
              {
                term: "Campuses",
                text: "Seminars, graduations, and student events with buffets or boxes.",
              },
              {
                term: "Family events",
                text: "Thanksgivings, pengajian, and arisan with tumpeng, tampah platters, or buffets.",
              },
            ],
          },
          {
            type: "steps",
            heading: [{ text: "Daily meals " }, { text: "for employees", italic: true }],
            items: [
              {
                term: "Numbers & schedule",
                text: "Tell us the approximate headcount, working days, and meal times for each shift.",
              },
              {
                term: "Rotating menu",
                text: "We plan a rotating menu of consistent home-style cooking so staff do not tire of it.",
              },
              {
                term: "Changing numbers",
                text: "Meal box quantities can be changed up to two days ahead, during office hours.",
              },
              {
                term: "Safe window",
                text: "Food is safe to eat for up to four hours after delivery, so we time deliveries to meal times.",
              },
            ],
          },
        ],
        faq: [
          {
            q: "Does Tiska provide daily meals for factory or office staff?",
            a: "Yes. We provide everyday meal catering with a rotating menu. The minimum box order is 25 boxes, and quantities can be changed up to two days ahead during office hours.",
          },
          {
            q: "Do you serve Cibubur?",
            a: "Yes. Cibubur is close to our kitchen, whether the part in East Jakarta or the parts in Depok and Bogor Regency.",
          },
          faqTestFood.en,
          faqMinimum.en,
        ],
      },
    },
  },
  {
    kind: "area",
    induk: "jakarta",
    slug: { id: "jakarta-utara", en: "north-jakarta" },
    foto: {
      src: "/galeri/pernikahan-adat.jpg",
      alt: { id: "Pengantin berbusana adat Jawa berjalan di tengah tamu di ballroom", en: "A bride and groom in Javanese attire walking among guests in a ballroom" },
    },
    label: { id: "Jakarta Utara", en: "North Jakarta" },
    quote: "corporate",
    copy: {
      id: {
        metaTitle: "Catering Jakarta Utara — Kelapa Gading, Sunter & PIK | Tiska Catering",
        metaDescription:
          "Catering di Jakarta Utara: Kelapa Gading, Sunter, Pluit, PIK, Ancol & Tanjung Priok. Acara kantor, pernikahan, acara keluarga. Halal & HACCP.",
        eyebrow: "Area Layanan · Jakarta Utara",
        h1: [{ text: "Catering di " }, { text: "Jakarta Utara", italic: true }],
        intro:
          "Kelapa Gading, Sunter, Pluit, Pantai Indah Kapuk, hingga kawasan pelabuhan Tanjung Priok — dilayani dengan perencanaan waktu yang matang.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "Jarak jauh, " }, { text: "perencanaan lebih awal", italic: true }],
            paragraphs: [
              "Jakarta Utara termasuk wilayah terjauh dari dapur pusat kami di Bogor. Rute utamanya melalui Tol Jagorawi lalu Tol Wiyoto Wiyono (Cawang–Tanjung Priok) atau tol dalam kota. Karena itu, untuk acara di Jakarta Utara kami merencanakan keberangkatan lebih awal dan memperhitungkan jam padat di jalur menuju lokasi.",
              "Ragam acaranya luas: kantor dan gudang di Sunter dan sekitar pelabuhan, pusat perbelanjaan dan gedung acara di Kelapa Gading, permukiman di Pluit dan PIK, serta venue terbuka di kawasan pantai Ancol.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Yang paling sering " }, { text: "diminta di Jakarta Utara", italic: true }],
            items: [
              {
                term: "Kantor, gudang & logistik",
                text: "Rapat, pelatihan, dan katering harian karyawan dengan nasi box atau prasmanan.",
              },
              {
                term: "Pernikahan & resepsi",
                text: "Resepsi buffet dan banquet di gedung serta hotel, dengan foodstall dan live cooking.",
              },
              {
                term: "Acara di venue terbuka",
                text: "Gathering dan family day di kawasan pantai dengan grill, BBQ, dan stall interaktif.",
              },
              {
                term: "Acara keluarga",
                text: "Ulang tahun, syukuran, dan arisan di rumah dengan menu dari 800+ pilihan — Nusantara, Asian, Peranakan, hingga Western.",
              },
            ],
          },
          {
            type: "list",
            heading: [{ text: "Yang perlu diperhatikan " }, { text: "untuk lokasi jauh", italic: true }],
            items: [
              {
                term: "Jam makan & batas aman",
                text: "Hidangan aman dikonsumsi hingga empat jam sejak diterima. Untuk acara panjang, lebih aman dua kali penyajian daripada satu kali kirim besar.",
              },
              {
                term: "Konfirmasi lebih awal",
                text: "Kunci jam acara dan alamat lengkap — termasuk pintu masuk dan tempat parkir kendaraan katering — beberapa hari sebelumnya.",
              },
              {
                term: "Venue terbuka",
                text: "Untuk acara di tepi pantai, siapkan area teduh untuk meja hidangan dan stall agar terlindung dari panas dan angin.",
              },
            ],
          },
          langkah.id,
        ],
        faq: [
          {
            q: "Apakah Tiska melayani Jakarta Utara meski dapurnya di Bogor?",
            a: "Ya. Kami melayani seluruh Jakarta. Untuk Jakarta Utara, keberangkatan kami rencanakan lebih awal dan biaya pengiriman menyesuaikan jarak serta jumlah pesanan.",
          },
          {
            q: "Bisakah menghadirkan live cooking untuk acara di Ancol atau venue terbuka?",
            a: "Bisa. Kami kerap menghadirkan area live cooking seperti grill, BBQ, egg station, atau steak. Sampaikan kondisi venue sejak awal agar penataannya disesuaikan.",
          },
          {
            q: "Apakah katering Tiska halal?",
            a: "Ya. Seluruh hidangan diolah di dapur bersertifikat Halal Indonesia yang menerapkan sistem keamanan pangan HACCP.",
          },
          faqWaktu.id,
          faqTestFood.id,
        ],
      },
      en: {
        metaTitle: "North Jakarta Catering — Kelapa Gading, Sunter & PIK | Tiska Catering",
        metaDescription:
          "Catering in North Jakarta: Kelapa Gading, Sunter, Pluit, PIK, Ancol & Tanjung Priok. Office events, weddings, family celebrations. Halal & HACCP.",
        eyebrow: "Service Area · North Jakarta",
        h1: [{ text: "Catering in " }, { text: "North Jakarta", italic: true }],
        intro:
          "Kelapa Gading, Sunter, Pluit, Pantai Indah Kapuk, and the Tanjung Priok port area — served with careful timing.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "Longer distance, " }, { text: "earlier planning", italic: true }],
            paragraphs: [
              "North Jakarta is among the farthest areas from our central kitchen in Bogor. The main route runs along the Jagorawi toll road and then the Wiyoto Wiyono toll road (Cawang–Tanjung Priok) or the inner-city toll road. For events in North Jakarta we therefore plan earlier departures and account for peak hours on the way.",
              "The range of events is wide: offices and warehouses in Sunter and around the port, malls and event halls in Kelapa Gading, homes in Pluit and PIK, and open-air venues along the Ancol waterfront.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Most requested " }, { text: "in North Jakarta", italic: true }],
            items: [
              {
                term: "Offices, warehouses & logistics",
                text: "Meetings, trainings, and daily staff meals with meal boxes or buffets.",
              },
              {
                term: "Weddings & receptions",
                text: "Buffet and banquet receptions at halls and hotels, with food stalls and live cooking.",
              },
              {
                term: "Open-air events",
                text: "Gatherings and family days by the beach with grill, BBQ, and interactive stalls.",
              },
              {
                term: "Family events",
                text: "Birthdays, thanksgivings, and arisan at home with a menu from 800+ choices — Indonesian, Asian, Peranakan, and Western.",
              },
            ],
          },
          {
            type: "list",
            heading: [{ text: "What to plan " }, { text: "for distant venues", italic: true }],
            items: [
              {
                term: "Meal times & safe window",
                text: "Food is safe to eat for up to four hours after delivery. For long events, two servings are safer than one large delivery.",
              },
              {
                term: "Confirm early",
                text: "Lock in the event time and full address — including the entrance and parking for the catering vehicle — a few days ahead.",
              },
              {
                term: "Open-air venues",
                text: "For beachside events, prepare a shaded area for food tables and stalls, sheltered from heat and wind.",
              },
            ],
          },
          langkah.en,
        ],
        faq: [
          {
            q: "Does Tiska serve North Jakarta even though the kitchen is in Bogor?",
            a: "Yes. We serve all of Jakarta. For North Jakarta we plan earlier departures, and the delivery fee depends on distance and order size.",
          },
          {
            q: "Can you bring live cooking to events in Ancol or other open-air venues?",
            a: "Yes. We often set up live-cooking areas such as grill, BBQ, egg station, or steak. Tell us about the venue early so the setup can be adjusted.",
          },
          faqWaktu.en,
          faqTestFood.en,
        ],
      },
    },
  },
  {
    kind: "area",
    induk: "jakarta",
    slug: { id: "jakarta-barat", en: "west-jakarta" },
    foto: {
      src: "/galeri/prasmanan-gubukan.jpg",
      alt: { id: "Jagung dan kacang rebus di tampah beralas daun pisang", en: "Boiled corn and peanuts on banana-leaf-lined trays" },
    },
    label: { id: "Jakarta Barat", en: "West Jakarta" },
    quote: "event",
    copy: {
      id: {
        metaTitle: "Catering Jakarta Barat — Kebon Jeruk, Puri & Slipi | Tiska Catering",
        metaDescription:
          "Catering di Jakarta Barat: Kebon Jeruk, Puri Indah, Kembangan, Slipi & Grogol. Acara keluarga di rumah, kantor, dan pernikahan. Halal & HACCP.",
        eyebrow: "Area Layanan · Jakarta Barat",
        h1: [{ text: "Catering di " }, { text: "Jakarta Barat", italic: true }],
        intro:
          "Dari perkantoran di Kebon Jeruk dan Slipi hingga perayaan keluarga di Puri Indah dan Meruya.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "Banyak perayaan " }, { text: "digelar di rumah", italic: true }],
            paragraphs: [
              "Jakarta Barat punya kawasan perkantoran di Slipi, Kebon Jeruk, dan Puri Kembangan, tetapi juga permukiman luas tempat banyak keluarga merayakan momen pentingnya di rumah sendiri — ulang tahun orang tua, syukuran rumah baru, arisan, hingga lamaran.",
              "Hidangan dikirim dari dapur kami di Bogor melalui Tol Jagorawi lalu Lingkar Luar Barat atau tol dalam kota menuju Tomang dan Slipi. Untuk acara di rumah, kami membantu sejak perencanaan ruang, agar tuan rumah bisa ikut menikmati acaranya.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Yang paling sering " }, { text: "diminta di Jakarta Barat", italic: true }],
            items: [
              {
                term: "Ulang tahun & syukuran",
                text: "Prasmanan, tumpeng, atau tampah jajan pasar untuk perayaan keluarga.",
              },
              {
                term: "Lamaran di rumah",
                text: "Jamuan hangat untuk pertemuan dua keluarga, dari hidangan utama hingga jajan pasar dalam tampah.",
              },
              {
                term: "Rapat & acara kantor",
                text: "Snack box, coffee break, dan makan siang untuk rapat, pelatihan, dan peluncuran.",
              },
              {
                term: "Arisan & makan malam",
                text: "Hidangan Nusantara, Asian, hingga Western, dengan foodstall atau live cooking bila diinginkan.",
              },
            ],
          },
          {
            type: "list",
            heading: [{ text: "Menyiapkan rumah " }, { text: "untuk jamuan", italic: true }],
            intro: "Beberapa hal kecil yang membuat acara di rumah berjalan lebih tenang.",
            items: [
              {
                term: "Area meja hidangan",
                text: "Pilih ruang yang mudah dijangkau tamu dan tidak menghalangi jalur keluar-masuk.",
              },
              {
                term: "Akses kendaraan",
                text: "Bila rumah berada di kompleks atau cluster dengan penjagaan, kabari petugas agar kendaraan katering bisa masuk.",
              },
              {
                term: "Jumlah tamu",
                text: "Hitung tamu yang hadir, termasuk keluarga inti dan petugas yang ikut makan, bukan jumlah undangan saja.",
              },
            ],
          },
          langkah.id,
        ],
        faq: [
          {
            q: "Berapa minimum pesanan untuk acara keluarga di rumah?",
            a: "Minimum 25 pax untuk buffet maupun meal box. Untuk acara yang lebih intim, kami dapat melayani mulai 20 pax dengan penyesuaian ketentuan service charge.",
          },
          {
            q: "Apakah bisa test food sebelum memesan untuk acara di rumah?",
            a: "Bisa. Hidangan test food dapat kami antar langsung ke rumah, sehingga keluarga bisa mencicipi bersama.",
          },
          {
            q: "Apakah katering Tiska halal?",
            a: "Ya. Seluruh hidangan diolah di dapur bersertifikat Halal Indonesia yang menerapkan sistem keamanan pangan HACCP.",
          },
          faqWaktu.id,
        ],
      },
      en: {
        metaTitle: "West Jakarta Catering — Kebon Jeruk, Puri & Slipi | Tiska Catering",
        metaDescription:
          "Catering in West Jakarta: Kebon Jeruk, Puri Indah, Kembangan, Slipi & Grogol. Family events at home, offices, and weddings. Halal & HACCP.",
        eyebrow: "Service Area · West Jakarta",
        h1: [{ text: "Catering in " }, { text: "West Jakarta", italic: true }],
        intro:
          "From offices in Kebon Jeruk and Slipi to family celebrations in Puri Indah and Meruya.",
        blocks: [
          {
            type: "prose",
            heading: [{ text: "Many celebrations " }, { text: "happen at home", italic: true }],
            paragraphs: [
              "West Jakarta has business districts in Slipi, Kebon Jeruk, and Puri Kembangan, but also wide residential areas where many families celebrate at home — a parent's birthday, a new-home thanksgiving, an arisan, or an engagement.",
              "Food is delivered from our kitchen in Bogor via the Jagorawi toll road and then the western Outer Ring Road or the inner-city toll road towards Tomang and Slipi. For home events, we help from the space planning onwards, so hosts can enjoy the occasion too.",
            ],
          },
          {
            type: "list",
            heading: [{ text: "Most requested " }, { text: "in West Jakarta", italic: true }],
            items: [
              {
                term: "Birthdays & thanksgivings",
                text: "Buffets, tumpeng, or tampah platters for family celebrations.",
              },
              {
                term: "Engagements at home",
                text: "A warm meal for two families meeting, from main dishes to traditional snacks on tampah trays.",
              },
              {
                term: "Office meetings & events",
                text: "Snack boxes, coffee breaks, and lunches for meetings, trainings, and launches.",
              },
              {
                term: "Arisan & dinners",
                text: "Indonesian, Asian, and Western dishes, with food stalls or live cooking if desired.",
              },
            ],
          },
          {
            type: "list",
            heading: [{ text: "Preparing your home " }, { text: "for a gathering", italic: true }],
            intro: "A few small things that make a home event run more calmly.",
            items: [
              {
                term: "Food table area",
                text: "Choose a space guests can reach easily that does not block the way in and out.",
              },
              {
                term: "Vehicle access",
                text: "If your home is in a gated complex, let security know so the catering vehicle can enter.",
              },
              {
                term: "Guest count",
                text: "Count the guests who will attend, including close family and helpers who will eat, not just invitations.",
              },
            ],
          },
          langkah.en,
        ],
        faq: [
          {
            q: "What is the minimum order for a family event at home?",
            a: "A minimum of 25 guests for buffet or meal boxes. For more intimate gatherings we can serve from 20 guests, with an adjusted service charge.",
          },
          faqTestFood.en,
          faqWaktu.en,
        ],
      },
    },
  },
];

// ─── Teks antarmuka halaman landing ─────────────────────────────────────────

export const landingUi = {
  id: {
    faq: "Pertanyaan umum",
    layananLain: "Layanan lainnya",
    area: "Area layanan",
    beranda: "Beranda",
    layanan: "Layanan",
    areaCrumb: "Area",
    unduhProfil: "Unduh company profile (PDF)",
    quote: {
      eyebrow: "Mulai percakapan",
      judul: [{ text: "Ceritakan " }, { text: "acara Anda", italic: true }] as RichText,
      intro:
        "Isi seperlunya — pesan Anda akan terbuka di WhatsApp tim kami, siap dikirim.",
      nama: "Nama",
      perusahaan: "Perusahaan / instansi",
      jenis: "Jenis acara",
      tanggal: "Tanggal acara",
      tamu: "Perkiraan jumlah tamu (pax)",
      lokasi: "Lokasi / venue",
      catatan: "Catatan (opsional)",
      kirim: "Lanjutkan ke WhatsApp",
      salam: "Halo Tiska Catering, saya ingin berdiskusi tentang acara:",
    },
  },
  en: {
    faq: "Frequently asked questions",
    layananLain: "Other services",
    area: "Service areas",
    beranda: "Home",
    layanan: "Services",
    areaCrumb: "Areas",
    unduhProfil: "Download company profile (PDF)",
    quote: {
      eyebrow: "Start a conversation",
      judul: [{ text: "Tell us about " }, { text: "your event", italic: true }] as RichText,
      intro:
        "Fill in what you can — your message will open in our team's WhatsApp, ready to send.",
      nama: "Name",
      perusahaan: "Company / institution",
      jenis: "Type of event",
      tanggal: "Event date",
      tamu: "Estimated guests (pax)",
      lokasi: "Location / venue",
      catatan: "Notes (optional)",
      kirim: "Continue to WhatsApp",
      salam: "Hello Tiska Catering, I would like to discuss an event:",
    },
  },
} satisfies Record<Lang, unknown>;

/** URL publik halaman landing per bahasa. */
export function landingPath(l: Landing, lang: Lang): string {
  const seg =
    lang === "en"
      ? l.kind === "service" ? "/en/services" : "/en/areas"
      : l.kind === "service" ? "/layanan" : "/area";
  return `${seg}/${l.slug[lang]}`;
}

/** Halaman indeks /layanan · /en/services */
export const layananIndex = {
  id: {
    metaTitle: "Layanan Catering Korporat, Pernikahan & Acara | Tiska Catering",
    metaDescription:
      "Layanan Tiska Catering: katering korporat, pernikahan, acara privat, tumpeng & hampers, buffet, fine dining, foodstall, hingga katering harian — Jakarta, Bogor & JaDeTaBek.",
    eyebrow: "Tiska Catering · Sejak 1980",
    h1: [{ text: "Layanan " }, { text: "kami", italic: true }] as RichText,
    intro:
      "Dari hari sakral hingga makan siang harian — satu standar premium di setiap skala.",
    semua: "Seluruh bentuk layanan",
    lihat: "Selengkapnya",
  },
  en: {
    metaTitle: "Corporate, Wedding & Event Catering Services | Tiska Catering",
    metaDescription:
      "Tiska Catering services: corporate catering, weddings, private events, tumpeng & hampers, buffets, fine dining, food stalls, and daily meals — Jakarta, Bogor & Greater Jakarta.",
    eyebrow: "Tiska Catering · Since 1980",
    h1: [{ text: "Our " }, { text: "services", italic: true }] as RichText,
    intro:
      "From sacred days to everyday lunches — one premium standard at every scale.",
    semua: "Everything we offer",
    lihat: "Read more",
  },
} satisfies Record<Lang, unknown>;
