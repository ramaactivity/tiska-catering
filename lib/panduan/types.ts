/**
 * Panduan — artikel SEO/GEO yang ditulis di repo (bukan dari /admin).
 *
 * File ini sengaja tanpa import supaya bisa dibaca langsung oleh
 * `node scripts/cek-panduan.ts` (pemeriksa sebelum terbit) tanpa bundler.
 */

export const KATEGORI_PANDUAN = [
  "Korporat",
  "Pernikahan",
  "Acara Keluarga",
  "Tumpeng & Hampers",
  "Perencanaan",
] as const;
export type KategoriPanduan = (typeof KATEGORI_PANDUAN)[number];

export type Panduan = {
  slug: string;
  /** ≤ 70 karakter; keyword utama ada di sini. */
  judul: string;
  /** ≤ 160 karakter; dipakai sebagai meta description. */
  ringkasan: string;
  /** Jawaban singkat 35–75 kata di atas isi — bagian yang paling sering dikutip AI. */
  jawaban: string;
  kategori: KategoriPanduan;
  /** Keyword utama (untuk pemantauan di Tiska Ops). */
  keyword: string;
  /** Tanggal tayang, YYYY-MM-DD, zona WIB. Artikel tidak terlihat sebelum tanggal ini. */
  terbit: string;
  /** Diisi saat isi diperbarui setelah terbit. */
  diperbarui?: string;
  /** File di public ("/panduan/<slug>.jpg") atau kunci foto situs ("layanan.2"); lihat fotoSampul di lib/panduan/index.ts. */
  sampul: string;
  sampulAlt: string;
  /** Isi dalam Markdown. Subjudul H2 berbentuk pertanyaan. */
  isi: string;
  faq: { q: string; a: string }[];
  /** Halaman layanan/area yang paling relevan, mis. "/layanan/katering-korporat". */
  terkait: string[];
};

/** Tanggal hari ini di WIB, format YYYY-MM-DD. */
export function hariIniWib(now = new Date()): string {
  return now.toLocaleDateString("sv-SE", { timeZone: "Asia/Jakarta" });
}

export type KeadaanPanduan = "tayang" | "terjadwal" | "ditahan";

export function keadaanPanduan(
  p: Pick<Panduan, "slug" | "terbit">,
  ditahan: ReadonlySet<string>,
  hari = hariIniWib(),
): KeadaanPanduan {
  if (ditahan.has(p.slug)) return "ditahan";
  return p.terbit <= hari ? "tayang" : "terjadwal";
}
