import type { Metadata } from "next";
import "./globals.css";
import { fraunces, instrumentSerif, spaceGrotesk } from "./fonts";
import LenisProvider from "@/components/providers/LenisProvider";
import WaKlik from "@/components/providers/WaKlik";
import { company } from "@/lib/content";

const SITE_URL = "https://tiskacatering.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tiska Catering — Katering Premium Jakarta & Bogor sejak 1980",
    template: "%s — Tiska Catering",
  },
  description:
    "Katering premium untuk acara korporat, pernikahan, dan perayaan privat di Jakarta, Bogor & JaDeTaBek. Tiga generasi sejak 1980, dapur Halal & HACCP.",
  keywords: [
    "catering korporat Jakarta",
    "catering perusahaan Jakarta",
    "catering premium Jakarta",
    "catering pernikahan Jakarta",
    "catering Bogor",
    "catering pernikahan Bogor",
    "Tiska Catering",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    siteName: company.namaLengkap,
    title: "Tiska Catering — Katering Premium Jakarta & Bogor sejak 1980",
    description:
      "Katering premium untuk acara korporat, pernikahan, dan perayaan privat di Jakarta, Bogor & JaDeTaBek. Tiga generasi sejak 1980.",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: { index: true, follow: true },
};

// Structured data untuk hasil pencarian (katering Bogor/Jakarta).
// Satu @graph dengan @id supaya entitas di halaman lain (Service di landing,
// Article di Kabar) menunjuk ke organisasi yang SAMA, bukan bikin organisasi
// baru tiap halaman.
const ORG_ID = `${SITE_URL}/#organization`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FoodEstablishment",
      "@id": ORG_ID,
      name: company.namaLengkap,
      alternateName: company.nama,
      slogan: company.tagline,
      foundingDate: String(company.berdiri),
      url: SITE_URL,
      logo: `${SITE_URL}/logo-tiska.webp`,
      image: `${SITE_URL}/opengraph-image`,
      // E.164 — format yang dibaca Google & direktori. Yang tampil ke pembaca
      // tetap versi lokal di lib/content.ts.
      telephone: "+62-251-8314442",
      email: company.emailAlt,
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: "+62-251-8314442",
          email: company.emailAlt,
          availableLanguage: ["id", "en"],
          areaServed: "ID",
        },
        {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: "+62-813-83108103",
          url: company.whatsappLink,
          availableLanguage: ["id", "en"],
          areaServed: "ID",
        },
      ],
      servesCuisine: ["Indonesian", "Asian", "Western"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Jl. Julang 1 No.3, RT.02/RW.06, Tanah Sereal",
        addressLocality: "Kota Bogor",
        addressRegion: "Jawa Barat",
        postalCode: "16161",
        addressCountry: "ID",
      },
      hasMenu: `${SITE_URL}/menu`,
      // Titik & tautan listing Google Maps "Tiska Catering" (dapur pusat, Tanah Sereal)
      geo: { "@type": "GeoCoordinates", latitude: -6.5725808, longitude: 106.7976087 },
      hasMap: "https://maps.google.com/?cid=15206880014487295910",
      areaServed: [
        "Jakarta",
        "Jakarta Selatan",
        "Jakarta Pusat",
        "Bogor",
        "Sentul",
        "Cibinong",
        "Depok",
        "Tangerang",
        "Tangerang Selatan",
        "Bekasi",
      ].map((name) => ({ "@type": "City", name })),
      sameAs: [company.instagramLink, company.facebookLink, company.tiktokLink],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: company.nama,
      inLanguage: ["id-ID", "en"],
      publisher: { "@id": ORG_ID },
    },
  ],
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${instrumentSerif.variable} ${spaceGrotesk.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LenisProvider>{children}</LenisProvider>
        <WaKlik />
      </body>
    </html>
  );
}
