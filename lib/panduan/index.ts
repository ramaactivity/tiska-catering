/**
 * Panduan — satu pintu baca untuk semua permukaan (halaman, sitemap, llms.txt,
 * API Tiska Ops). Jangan memfilter artikel di tempat lain.
 *
 * Terbit otomatis: artikel di repo punya `terbit` (WIB). Halaman memakai ISR,
 * jadi artikel muncul sendiri begitu tanggalnya tiba; cron 00.05 WIB
 * (/api/cron/panduan) me-revalidate supaya munculnya tepat tengah malam.
 *
 * Tahan darurat: Tiska Ops bisa menahan artikel lewat /api/panduan. Daftar
 * slug yang ditahan disimpan di Supabase Storage `panduan/ditahan.json`.
 */
import "server-only";
import { cache } from "react";
import { marked } from "marked";
import { readJsonObject, remoteStorageEnabled, writeJsonObject } from "@/lib/storage";
import type { getSiteImages } from "@/lib/site-images";
import { semuaPanduan } from "@/content/panduan";
import { hariIniWib, keadaanPanduan, type Panduan } from "./types";

export { semuaPanduan };
export * from "./types";

const DITAHAN_KEY = "panduan/ditahan.json";

// ponytail: storage gagal dibaca = dianggap tidak ada yang ditahan (fail-open,
// readJsonObject menelan error). Tahan = rem darurat, bukan gerbang persetujuan.
export const bacaDitahan = cache(async (): Promise<Set<string>> => {
  if (!remoteStorageEnabled()) return new Set();
  return new Set((await readJsonObject<string[]>(DITAHAN_KEY)) ?? []);
});

export async function aturDitahan(slug: string, tahan: boolean): Promise<string[]> {
  const set = await bacaDitahan();
  if (tahan) set.add(slug);
  else set.delete(slug);
  const daftar = [...set].sort();
  await writeJsonObject(DITAHAN_KEY, daftar);
  return daftar;
}

/** Artikel yang sudah tayang hari ini (WIB), terbaru dulu. */
export async function panduanTayang(): Promise<Panduan[]> {
  const ditahan = await bacaDitahan();
  const hari = hariIniWib();
  return semuaPanduan
    .filter((p) => keadaanPanduan(p, ditahan, hari) === "tayang")
    .sort((a, b) => (a.terbit < b.terbit ? 1 : -1));
}

export async function panduanBySlug(slug: string): Promise<Panduan | null> {
  return (await panduanTayang()).find((p) => p.slug === slug) ?? null;
}

export const pathPanduan = (slug: string) => `/panduan/${slug}`;

// ─── Render isi ───────────────────────────────────────────────────────────────

export type Subjudul = { id: string; teks: string };

const idDari = (teks: string) =>
  teks
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 64);

/** Markdown → HTML + daftar H2 (untuk daftar isi). Isi ditulis tim sendiri, bukan input publik. */
export function renderIsi(md: string): { html: string; subjudul: Subjudul[] } {
  const subjudul: Subjudul[] = [];
  const renderer = new marked.Renderer();
  renderer.heading = function ({ tokens, depth }) {
    const teks = this.parser.parseInline(tokens);
    if (depth !== 2) return `<h${depth}>${teks}</h${depth}>`;
    const polos = teks.replace(/<[^>]+>/g, "");
    const id = idDari(polos);
    subjudul.push({ id, teks: polos });
    return `<h2 id="${id}">${teks}</h2>`;
  };
  renderer.table = function (token) {
    // Tabel dibungkus agar bisa digeser di layar HP tanpa merusak tata letak.
    return `<div class="panduan-tabel">${marked.Renderer.prototype.table.call(this, token)}</div>`;
  };
  const html = marked.parse(md, { renderer, async: false }) as string;
  return { html, subjudul };
}

export function menitBaca(md: string): number {
  return Math.max(1, Math.round(md.split(/\s+/).length / 200));
}

type SiteImages = Awaited<ReturnType<typeof getSiteImages>>;

/** `sampul` = file di public (mis. "/panduan/x.jpg") atau jalur ke foto situs (mis. "layanan.2"), jadi foto yang diganti di /admin/foto ikut terpakai. */
export function fotoSampul(p: Panduan, si: SiteImages): string {
  if (p.sampul.startsWith("/")) return p.sampul;
  const v = p.sampul
    .split(".")
    .reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], si);
  const src = (v as { src?: string } | undefined)?.src;
  return src ?? si.cta.src;
}
