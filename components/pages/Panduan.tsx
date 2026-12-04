import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import CTA from "@/components/sections/CTA";
import PageHero from "@/components/sections/PageHero";
import Reveal from "@/components/motion/Reveal";
import { waLink } from "@/lib/content";
import { areas, landingPath, services } from "@/lib/landing";
import { getSiteImages } from "@/lib/site-images";
import {
  KATEGORI_PANDUAN,
  fotoSampul,
  menitBaca,
  panduanBySlug,
  panduanTayang,
  pathPanduan,
  renderIsi,
  type Panduan,
} from "@/lib/panduan";

const SITE_URL = "https://tiskacatering.com";
const ORG = { "@id": `${SITE_URL}/#organization` };

const tanggal = (iso: string) =>
  new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date(`${iso}T00:00:00+07:00`));

const jsonLd = (data: unknown) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
  />
);

/** Label halaman layanan/area untuk tautan "Layanan terkait". */
function labelLanding(path: string): string | null {
  const l = [...services, ...areas].find((x) => landingPath(x, "id") === path);
  return l ? l.label.id : null;
}

// ─── Daftar /panduan ─────────────────────────────────────────────────────────

export const panduanIndexMetadata: Metadata = {
  title: "Panduan Acara | Merencanakan Katering Kantor, Pernikahan & Syukuran",
  description:
    "Panduan dari dapur Tiska Catering sejak 1980: menghitung porsi, menyusun menu, jadwal pemesanan, dan dokumen vendor untuk acara di Jakarta & Bogor.",
  alternates: { canonical: "/panduan" },
  openGraph: { url: "/panduan", type: "website", title: "Panduan Acara — Tiska Catering" },
};

export async function PanduanIndex() {
  const [semua, si] = await Promise.all([panduanTayang(), getSiteImages()]);
  const kelompok = KATEGORI_PANDUAN.map((k) => ({
    kategori: k,
    daftar: semua.filter((p) => p.kategori === k),
  })).filter((g) => g.daftar.length);

  return (
    <>
      {jsonLd({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Panduan Acara — Tiska Catering",
        url: `${SITE_URL}/panduan`,
        publisher: ORG,
        hasPart: semua.map((p) => ({
          "@type": "Article",
          headline: p.judul,
          url: SITE_URL + pathPanduan(p.slug),
        })),
      })}
      <Nav lang="id" />
      <main>
        <PageHero
          eyebrow="Panduan Acara"
          judul={[{ text: "Dari dapur, " }, { text: "untuk perencana acara", italic: true }]}
          intro="Catatan praktis dari 45 tahun menyiapkan hidangan untuk rapat, pernikahan, dan syukuran — supaya Anda bisa merencanakan dengan tenang."
        />
        <section className="bg-paper-bg px-6 py-[12vh] text-paper-ink md:px-10">
          <div className="mx-auto max-w-[1280px]">
            {kelompok.length > 0 && (
              <nav aria-label="Kategori panduan" className="mb-14 flex flex-wrap gap-2.5">
                {kelompok.map((g) => (
                  <a
                    key={g.kategori}
                    href={`#${g.kategori.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                    className="rounded-full border border-line-d px-4 py-2 text-[12px] uppercase tracking-[0.16em] text-paper-ink/75 transition-colors hover:border-gold-deep hover:text-gold-deep"
                  >
                    {g.kategori} · {g.daftar.length}
                  </a>
                ))}
              </nav>
            )}
            {kelompok.length === 0 && (
              <p className="text-[16px] text-paper-ink/70">Panduan pertama sedang disiapkan.</p>
            )}
            {kelompok.map((g) => (
              <section
                key={g.kategori}
                id={g.kategori.toLowerCase().replace(/[^a-z]+/g, "-")}
                className="mb-16 scroll-mt-28"
              >
                <h2 className="mb-6 border-b border-line-d pb-4 font-display text-[clamp(26px,3vw,36px)] font-light">
                  {g.kategori}
                </h2>
                <DaftarPanduan daftar={g.daftar} si={si} />
              </section>
            ))}
          </div>
        </section>
        <CTA photo={si.cta} lang="id" />
      </main>
      <Footer lang="id" />
    </>
  );
}

// ─── Detail /panduan/[slug] ──────────────────────────────────────────────────

type SiteImages = Awaited<ReturnType<typeof getSiteImages>>;

/** Daftar kartu panduan (sampul + judul + ringkasan) — dipakai di /panduan dan /kabar. */
function DaftarPanduan({ daftar, si }: { daftar: Panduan[]; si: SiteImages }) {
  return (
    <ul className="grid gap-x-10 gap-y-2 md:grid-cols-2">
      {daftar.map((p) => (
        <li key={p.slug}>
          <Link
            href={pathPanduan(p.slug)}
            className="group grid grid-cols-[88px_minmax(0,1fr)] gap-5 rounded-lg py-4 sm:grid-cols-[120px_minmax(0,1fr)]"
          >
            <span className="relative aspect-[4/3] overflow-hidden rounded-md">
              <Image
                src={fotoSampul(p, si)}
                alt=""
                fill
                sizes="120px"
                className="object-cover transition-transform duration-[1200ms] group-hover:scale-[1.05]"
              />
            </span>
            <span>
              <span className="block font-display text-[clamp(18px,1.8vw,21px)] font-light leading-[1.25] transition-colors group-hover:text-gold-deep">
                {p.judul}
              </span>
              <span className="mt-2 line-clamp-2 block text-[14px] leading-[1.65] text-paper-ink/70">
                {p.ringkasan}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Bagian "Panduan Acara" di halaman Kabar: kabar diisi dari admin, panduan dari repo — supaya artikel tidak hanya ditautkan dari footer. */
export async function PanduanDiKabar() {
  const [semua, si] = await Promise.all([panduanTayang(), getSiteImages()]);
  if (!semua.length) return null;
  return (
    <section className="bg-paper-bg px-6 py-[12vh] text-paper-ink md:px-10">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-b border-line-d pb-5">
          <div>
            <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-gold-deep">Panduan Acara</p>
            <h2 className="font-display text-[clamp(28px,3.4vw,42px)] font-light leading-[1.15]">
              Catatan praktis untuk perencana acara
            </h2>
          </div>
          <Link
            href="/panduan"
            className="rounded-full border border-line-d px-5 py-2.5 text-[12px] uppercase tracking-[0.16em] text-paper-ink/80 transition-colors hover:border-gold-deep hover:text-gold-deep"
          >
            Semua panduan · {semua.length}
          </Link>
        </div>
        <DaftarPanduan daftar={semua.slice(0, 6)} si={si} />
      </div>
    </section>
  );
}

export async function panduanMetadata(slug: string): Promise<Metadata> {
  const p = await panduanBySlug(slug);
  if (!p) return { title: "Panduan tidak ditemukan" };
  const si = await getSiteImages();
  const url = pathPanduan(p.slug);
  return {
    title: p.judul,
    description: p.ringkasan,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      locale: "id_ID",
      title: p.judul,
      description: p.ringkasan,
      publishedTime: p.terbit,
      modifiedTime: p.diperbarui ?? p.terbit,
      images: [{ url: fotoSampul(p, si), alt: p.sampulAlt }],
    },
  };
}

export async function PanduanDetail({ slug }: { slug: string }) {
  const p = await panduanBySlug(slug);
  if (!p) notFound();
  const [semua, si] = await Promise.all([panduanTayang(), getSiteImages()]);
  const { html, subjudul } = renderIsi(p.isi);
  const url = SITE_URL + pathPanduan(p.slug);
  const sampul = fotoSampul(p, si);
  const sampulAbs = sampul.startsWith("http") ? sampul : SITE_URL + sampul;
  const lainnya = pilihLainnya(p, semua);
  const terkait = p.terkait
    .map((href) => ({ href, label: labelLanding(href) }))
    .filter((x): x is { href: string; label: string } => !!x.label);

  return (
    <>
      {jsonLd({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            "@id": `${url}#artikel`,
            headline: p.judul,
            description: p.ringkasan,
            image: [sampulAbs],
            datePublished: `${p.terbit}T00:00:00+07:00`,
            dateModified: `${p.diperbarui ?? p.terbit}T00:00:00+07:00`,
            inLanguage: "id",
            articleSection: p.kategori,
            keywords: p.keyword,
            author: { "@type": "Organization", name: "Tim Tiska Catering", ...ORG },
            publisher: ORG,
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Beranda", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "Panduan", item: `${SITE_URL}/panduan` },
              { "@type": "ListItem", position: 3, name: p.judul, item: url },
            ],
          },
          p.faq.length > 0 && {
            "@type": "FAQPage",
            mainEntity: p.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ].filter(Boolean),
      })}
      <Nav lang="id" />
      <main>
        <article>
          <header className="bg-ink px-6 pb-14 pt-[22vh] md:px-10">
            <div className="mx-auto max-w-[860px]">
              <nav aria-label="Remah roti" className="mb-8 text-[12px] text-paper/50">
                <Link href="/" className="hover:text-gold-soft">Beranda</Link>
                <span className="mx-2">›</span>
                <Link href="/panduan" className="hover:text-gold-soft">Panduan</Link>
                <span className="mx-2">›</span>
                <span className="text-paper/70">{p.kategori}</span>
              </nav>
              <Reveal>
                <h1 className="font-display text-[clamp(32px,5vw,60px)] font-light leading-[1.06] tracking-[-0.015em] text-paper">
                  {p.judul}
                </h1>
              </Reveal>
              <p className="mt-6 text-[13px] text-paper/55">
                Oleh Tim Tiska Catering · {p.diperbarui ? "Diperbarui" : "Terbit"}{" "}
                <time dateTime={p.diperbarui ?? p.terbit}>{tanggal(p.diperbarui ?? p.terbit)}</time>{" "}
                · {menitBaca(p.isi)} menit baca
              </p>
              <Reveal delay={0.1}>
                <div className="mt-10 rounded-xl border border-gold/35 bg-ink-3 p-6 md:p-8">
                  <p className="mb-3 text-[11px] uppercase tracking-[0.24em] text-gold-soft">Jawaban singkat</p>
                  <p className="text-[clamp(16px,1.8vw,18px)] leading-[1.75] text-paper/90">{p.jawaban}</p>
                </div>
              </Reveal>
            </div>
            <div className="relative mx-auto mt-12 aspect-[16/9] max-w-[1080px] overflow-hidden rounded-xl">
              <Image src={sampul} alt={p.sampulAlt} fill priority sizes="(min-width: 1080px) 1080px, 100vw" className="object-cover" />
            </div>
          </header>

          <div className="bg-paper-bg px-6 py-[10vh] text-paper-ink md:px-10">
            <div className="mx-auto grid max-w-[1080px] gap-12 lg:grid-cols-[220px_minmax(0,1fr)]">
              {subjudul.length > 2 && (
                <nav aria-label="Daftar isi" className="hidden lg:block">
                  <div className="sticky top-28">
                    <p className="mb-4 text-[11px] uppercase tracking-[0.22em] text-gold-deep">Daftar isi</p>
                    <ol className="space-y-3 border-l border-line-d pl-4 text-[13.5px] leading-[1.5] text-paper-ink/70">
                      {subjudul.map((s) => (
                        <li key={s.id}>
                          <a href={`#${s.id}`} className="hover:text-gold-deep">{s.teks}</a>
                        </li>
                      ))}
                      {p.faq.length > 0 && (
                        <li><a href="#tanya-jawab" className="hover:text-gold-deep">Tanya jawab</a></li>
                      )}
                    </ol>
                  </div>
                </nav>
              )}
              <div className="max-w-[700px]">
                <div
                  className="panduan-prose text-[clamp(16px,1.6vw,17.5px)]"
                  dangerouslySetInnerHTML={{ __html: html }}
                />

                {p.faq.length > 0 && (
                  <section id="tanya-jawab" className="mt-16 scroll-mt-28">
                    <h2 className="mb-6 font-display text-[clamp(24px,2.6vw,32px)] font-light">Tanya jawab</h2>
                    <dl className="divide-y divide-line-d border-y border-line-d">
                      {p.faq.map((f) => (
                        <div key={f.q} className="py-5">
                          <dt className="text-[16.5px] font-medium">{f.q}</dt>
                          <dd className="mt-2 text-[15.5px] leading-[1.75] text-paper-ink/80">{f.a}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                )}

                <div className="mt-14 rounded-xl bg-ink p-7 text-paper md:p-9">
                  <p className="font-display text-[clamp(20px,2.2vw,26px)] font-light leading-[1.3]">
                    Sedang merencanakan acara? Ceritakan tanggal, jumlah tamu, dan lokasinya.
                  </p>
                  <a
                    href={waLink(`Halo Tiska, saya baru membaca panduan "${p.judul}" dan ingin berdiskusi soal acara saya.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/70 px-6 py-3 text-[12.5px] uppercase tracking-[0.16em] text-gold-soft transition-colors hover:bg-gold hover:text-ink"
                  >
                    Diskusi via WhatsApp <span aria-hidden>→</span>
                  </a>
                  {terkait.length > 0 && (
                    <p className="mt-6 text-[14px] leading-[1.8] text-paper/70">
                      Lihat juga:{" "}
                      {terkait.map((t, i) => (
                        <span key={t.href}>
                          {i > 0 && " · "}
                          <Link href={t.href} className="underline underline-offset-2 hover:text-gold-soft">{t.label}</Link>
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </article>

        {lainnya.length > 0 && (
          <section className="bg-paper-bg px-6 pb-[12vh] text-paper-ink md:px-10">
            <div className="mx-auto max-w-[1080px] border-t border-line-d pt-12">
              <p className="mb-6 text-[11px] uppercase tracking-[0.24em] text-gold-deep">Panduan lainnya</p>
              <ul className="grid gap-6 md:grid-cols-3">
                {lainnya.map((x) => (
                  <li key={x.slug}>
                    <Link href={pathPanduan(x.slug)} className="group block">
                      <span className="text-[11px] uppercase tracking-[0.18em] text-paper-ink/50">{x.kategori}</span>
                      <span className="mt-2 block font-display text-[19px] font-light leading-[1.3] group-hover:text-gold-deep">
                        {x.judul}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
        <CTA photo={si.cta} lang="id" />
      </main>
      <Footer lang="id" />
    </>
  );
}

/** Kategori sama didahulukan; artikel yang sudah ditautkan di isi dilewati. */
function pilihLainnya(p: Panduan, semua: Panduan[]): Panduan[] {
  return semua
    .filter((x) => x.slug !== p.slug && !p.isi.includes(pathPanduan(x.slug)))
    .sort((a, b) => Number(b.kategori === p.kategori) - Number(a.kategori === p.kategori))
    .slice(0, 3);
}
