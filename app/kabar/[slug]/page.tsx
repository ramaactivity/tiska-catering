import KabarDetail, { kabarDetailMetadata } from "@/components/pages/KabarDetail";

// ISR: halaman ini menampilkan konten yang dikelola dari /admin. Jendela 60
// detik hanya jaring pengaman — setiap penyimpanan di admin memanggil
// revalidatePath, jadi perubahan tetap tampil seketika. Sebelumnya
// force-dynamic, yang mengirim no-store dan membuat TTFB ~1,1 detik.
export const revalidate = 3600; // jaring pengaman; simpan di admin memanggil revalidatePath (langsung tampil)
// Tanpa generateStaticParams, rute dinamis dirender ulang tiap request
// (cache-control no-store, audit 4 Des 2026). Array kosong = dibuat saat
// pertama dibuka lalu di-cache.
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return kabarDetailMetadata((await params).slug, "id");
}

export default async function Page({ params }: Props) {
  return <KabarDetail slug={(await params).slug} lang="id" />;
}
