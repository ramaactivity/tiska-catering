import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { hariIniWib, pathPanduan, panduanTayang } from "@/lib/panduan";
import { kirimIndexNow } from "@/lib/indexnow";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

/** Segarkan halaman panduan tepat setelah tengah malam WIB (vercel.json) supaya
 *  artikel bertanggal hari ini langsung tayang, lalu kabari IndexNow. */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  revalidatePanduan();
  const hari = hariIniWib();
  const baru = (await panduanTayang()).filter((p) => p.terbit === hari);
  const paths = baru.map((p) => pathPanduan(p.slug));
  const indexnow = paths.length
    ? await kirimIndexNow([...paths, "/panduan"]).catch((e) => `gagal: ${e}`)
    : "tidak ada artikel baru";
  return NextResponse.json({ ok: true, hari, terbit: paths, indexnow });
}

function revalidatePanduan() {
  revalidatePath("/panduan");
  revalidatePath("/panduan/[slug]", "page");
  revalidatePath("/sitemap.xml");
  revalidatePath("/llms.txt");
}
