import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  aturDitahan,
  bacaDitahan,
  hariIniWib,
  keadaanPanduan,
  pathPanduan,
  semuaPanduan,
} from "@/lib/panduan";

export const dynamic = "force-dynamic";

/**
 * Jembatan ke Tiska Ops (header `x-ops-secret` = env OPS_SECRET).
 * GET  → semua artikel + keadaannya (tayang / terjadwal / ditahan).
 * POST → { slug, tahan } menahan atau melepas artikel (rem darurat).
 */
function izin(req: Request): boolean {
  const s = process.env.OPS_SECRET;
  return !!s && req.headers.get("x-ops-secret") === s;
}

async function daftar() {
  const ditahan = await bacaDitahan();
  const hari = hariIniWib();
  return {
    hari,
    artikel: semuaPanduan.map((p) => ({
      slug: p.slug,
      path: pathPanduan(p.slug),
      judul: p.judul,
      kategori: p.kategori,
      keyword: p.keyword,
      terbit: p.terbit,
      diperbarui: p.diperbarui ?? null,
      keadaan: keadaanPanduan(p, ditahan, hari),
    })),
  };
}

export async function GET(req: Request) {
  if (!izin(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  return NextResponse.json(await daftar());
}

export async function POST(req: Request) {
  if (!izin(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const body = (await req.json().catch(() => null)) as { slug?: unknown; tahan?: unknown } | null;
  const slug = typeof body?.slug === "string" ? body.slug : "";
  if (!semuaPanduan.some((p) => p.slug === slug) || typeof body?.tahan !== "boolean") {
    return NextResponse.json({ error: "slug atau tahan tidak valid" }, { status: 400 });
  }
  await aturDitahan(slug, body.tahan);
  revalidatePath("/panduan");
  revalidatePath(pathPanduan(slug));
  revalidatePath("/sitemap.xml");
  revalidatePath("/llms.txt");
  return NextResponse.json(await daftar());
}
