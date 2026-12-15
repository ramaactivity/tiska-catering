/**
 * Pemeriksa panduan sebelum terbit. Jalankan: `npm run cek-panduan`
 * (atau `node scripts/cek-panduan.ts [slug]`). Gagal (exit 1) bila ada ❌.
 *
 * Diadaptasi dari tools/artikel/cek.mjs milik Atapura Website.
 * Pengecualian kata terlarang: tulis `<!-- cek-izinkan: kata -->` di isi.
 */
import { existsSync } from "node:fs";
import { semuaPanduan } from "../content/panduan/index.ts";
import { areas, services } from "../lib/landing.ts";
import { hariIniWib, KATEGORI_PANDUAN, type Panduan } from "../lib/panduan/types.ts";

const STATIS = ["/", "/layanan", "/menu", "/galeri", "/tentang", "/panduan"];
const LANDING = [
  ...services.map((l) => `/layanan/${l.slug.id}`),
  ...areas.map((l) => `/area/${l.slug.id}`),
];
const KABAR = ["/kabar/kapan-sebaiknya-memesan-katering", "/kabar/membaca-biaya-katering", "/kabar/dari-dapur-bogor-ke-meja-jakarta"];
const VALID = new Set([...STATIS, ...LANDING, ...KABAR]);

// Brand: tanpa hype, tanpa harga, tanpa nama pesaing, tanpa klise AI.
const TERLARANG = [
  /\bterbaik\b/i, /\btermurah\b/i, /\bmurah\b/i, /\bdijamin\b/i, /\bpasti\b/i, /\bnomor satu\b/i,
  /wujudkan impian/i, /selamat menikmati/i, /\bsemoga\b/i, /tak perlu khawatir/i, /tidak perlu khawatir/i,
  /\bRp\s?\d/i, /\brupiah\b/i, /\bribu(an)?\b/i,
  /jagarasa|medina|nendia|puspita|puspa catering|kenanga|alfabet|akasya|dapur solo|daily catering|al'?s catering|plataran/i,
  /bukan sekadar/i, /lebih dari sekadar/i, /di era/i, /mari kita/i, /pada akhirnya/i,
];

const kata = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const target = process.argv[2];
const slugs = new Map(semuaPanduan.map((p) => [p.slug, p]));
let gagal = 0;

function cek(p: Panduan) {
  const err: string[] = [];
  const warn: string[] = [];
  const izin = [...p.isi.matchAll(/<!--\s*cek-izinkan:\s*([^>]+?)\s*-->/g)].map((m) => m[1].toLowerCase());
  const teks = [p.judul, p.ringkasan, p.jawaban, p.isi.replace(/<!--[\s\S]*?-->/g, ""), ...p.faq.flatMap((f) => [f.q, f.a])].join("\n");

  if (!/^[a-z0-9-]+$/.test(p.slug)) err.push("slug hanya huruf kecil, angka, tanda hubung");
  if (p.judul.length > 70) err.push(`judul ${p.judul.length} karakter (maks 70)`);
  if (p.ringkasan.length > 160 || p.ringkasan.length < 90) err.push(`ringkasan ${p.ringkasan.length} karakter (90–160)`);
  const kj = kata(p.jawaban);
  if (kj < 35 || kj > 75) err.push(`jawaban ${kj} kata (35–75)`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.terbit) || Number.isNaN(Date.parse(p.terbit))) err.push(`terbit "${p.terbit}" bukan YYYY-MM-DD`);
  if (!KATEGORI_PANDUAN.includes(p.kategori)) err.push(`kategori "${p.kategori}" tidak dikenal`);
  if (!p.sampulAlt.trim()) err.push("sampulAlt kosong");

  const ki = kata(p.isi);
  if (ki < 800) err.push(`isi ${ki} kata (min 800)`);
  const h2 = p.isi.match(/^## .+$/gm) ?? [];
  if (h2.length < 3) err.push(`hanya ${h2.length} subjudul H2 (min 3)`);
  const h2Tanya = h2.filter((h) => h.trim().endsWith("?")).length;
  if (h2Tanya < Math.ceil(h2.length / 2)) warn.push(`baru ${h2Tanya}/${h2.length} subjudul berbentuk pertanyaan`);
  if (p.faq.length < 3) err.push(`FAQ ${p.faq.length} (min 3)`);

  // keyword utama: tiap kata ada di judul, dan di paragraf pertama/jawaban
  const kw = p.keyword.toLowerCase().split(/\s+/);
  const judulL = p.judul.toLowerCase();
  if (!kw.every((w) => judulL.includes(w))) warn.push(`keyword "${p.keyword}" tidak utuh di judul`);
  const pembuka = (p.jawaban + " " + p.isi.split(/\n\n/)[0]).toLowerCase();
  if (!kw.every((w) => pembuka.includes(w))) warn.push(`keyword "${p.keyword}" tidak ada di jawaban/paragraf pertama`);

  for (const re of TERLARANG) {
    const m = teks.match(re);
    if (m && !izin.includes(m[0].toLowerCase())) err.push(`kata terlarang: "${m[0]}"`);
  }

  // tabel: maks 4 kolom supaya terbaca di HP
  for (const baris of p.isi.split("\n").filter((l) => /^\|.*\|$/.test(l.trim()))) {
    const kol = baris.trim().slice(1, -1).split("|").length;
    if (kol > 4) { err.push(`tabel ${kol} kolom (maks 4)`); break; }
  }

  // tautan internal
  const tautan = [...p.isi.matchAll(/\]\((\/[^)\s#]*)(#[^)]*)?\)/g)].map((m) => m[1]);
  let keLanding = 0;
  let kePanduan = 0;
  for (const href of tautan) {
    if (href.startsWith("/panduan/")) {
      const t = slugs.get(href.slice(9));
      if (!t) err.push(`tautan ke panduan tidak ada: ${href}`);
      // 404 hanya bila tujuan belum tayang saat artikel ini sudah tayang; tujuan yang sudah tayang hari ini aman.
      else if (t.terbit > p.terbit && t.terbit > hariIniWib()) err.push(`tautan ke ${href} yang baru tayang ${t.terbit} (artikel ini ${p.terbit}) → 404`);
      else kePanduan++;
    } else if (href.startsWith("/unduh/")) {
      if (!existsSync(`public${href}`)) err.push(`file unduhan tidak ada: public${href}`);
    } else if (!VALID.has(href)) err.push(`tautan internal tidak dikenal: ${href}`);
    else if (LANDING.includes(href)) keLanding++;
  }
  if (keLanding < 1) err.push("min 1 tautan ke halaman layanan/area di isi");
  if (tautan.length < 3) err.push(`baru ${tautan.length} tautan internal (min 3)`);
  if (kePanduan < 1) warn.push("belum menautkan panduan lain (tambahkan setelah ada yang tayang)");
  for (const t of p.terkait) if (!LANDING.includes(t)) err.push(`terkait tidak dikenal: ${t}`);

  const masuk = semuaPanduan.filter((x) => x.slug !== p.slug && x.isi.includes(`/panduan/${p.slug}`)).length;
  return { err, warn, info: `${ki} kata · ${h2.length} H2 · ${tautan.length} tautan · ${masuk} tautan masuk · terbit ${p.terbit}` };
}

const dup = semuaPanduan.map((p) => p.slug).filter((s, i, a) => a.indexOf(s) !== i);
if (dup.length) { console.log(`❌ slug ganda: ${dup.join(", ")}`); gagal++; }

for (const p of semuaPanduan) {
  if (target && p.slug !== target) continue;
  const { err, warn, info } = cek(p);
  console.log(`${err.length ? "❌" : "✅"} ${p.slug} — ${info}`);
  for (const e of err) console.log(`   ❌ ${e}`);
  for (const w of warn) console.log(`   ⚠️  ${w}`);
  if (err.length) gagal++;
}
process.exit(gagal ? 1 : 0);
