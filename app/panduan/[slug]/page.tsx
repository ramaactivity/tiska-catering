import { PanduanDetail, panduanMetadata } from "@/components/pages/Panduan";

// ISR sejam. generateStaticParams kosong = halaman dibuat saat pertama dibuka
// lalu di-cache (tanpa ini rute dinamis dirender ulang tiap request, no-store).
// Artikel terjadwal sengaja tidak dibangun di depan: sebelum tanggalnya → 404.
export const revalidate = 3600;
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return panduanMetadata((await params).slug);
}

export default async function Page({ params }: Props) {
  return <PanduanDetail slug={(await params).slug} />;
}
