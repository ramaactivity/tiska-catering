import { NextResponse } from "next/server";
import { openTableEnabled, sb } from "@/lib/opentable/db";

export const dynamic = "force-dynamic";

/**
 * POST (dari browser pengunjung, lewat sendBeacon) → catat satu klik tombol WhatsApp.
 * GET  (Tiska Ops, header `x-ops-secret` = env OPS_SECRET) → ringkasan klik (db/wa-klik.sql).
 */
export async function POST(req: Request) {
  // ponytail: cuma tolak kiriman lintas situs; klik palsu dari skrip same-origin tetap bisa masuk. Tambah rate-limit per IP kalau angkanya mulai aneh.
  const origin = req.headers.get("origin");
  if (!origin || new URL(origin).host !== req.headers.get("host")) return new NextResponse(null, { status: 403 });
  // Hanya produksi yang dicatat — klik saat uji di laptop tidak mengotori statistik.
  if (process.env.VERCEL_ENV !== "production" || !openTableEnabled()) return new NextResponse(null, { status: 204 });

  let body: { halaman?: unknown; tombol?: unknown };
  try {
    body = JSON.parse(await req.text());
  } catch {
    return new NextResponse(null, { status: 400 });
  }
  const halaman = typeof body.halaman === "string" ? body.halaman.slice(0, 200) : "";
  const tombol = typeof body.tombol === "string" ? body.tombol.trim().slice(0, 80) : "";
  if (!halaman.startsWith("/")) return new NextResponse(null, { status: 400 });

  const { error } = await sb().from("wa_klik").insert({ halaman, tombol });
  if (error) {
    console.error("[wa-klik] gagal mencatat:", error.message);
    return new NextResponse(null, { status: 500 });
  }
  return new NextResponse(null, { status: 204 });
}

export async function GET(req: Request) {
  const s = process.env.OPS_SECRET;
  if (!s || req.headers.get("x-ops-secret") !== s) return NextResponse.json({ error: "tidak berhak" }, { status: 401 });
  const hari = Math.min(Math.max(Number(new URL(req.url).searchParams.get("hari")) || 28, 1), 365);
  const { data, error } = await sb().rpc("wa_klik_ringkas", { hari });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
