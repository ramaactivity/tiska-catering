import type { Metadata } from "next";
import { HomePage } from "@/components/pages/SitePages";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { alternates: alternates("/", "id") };

// ISR: halaman ini menampilkan konten yang dikelola dari /admin. Setiap
// penyimpanan di admin memanggil revalidatePath, jadi perubahan tetap tampil
// seketika; jendela 1 jam hanya jaring pengaman (mis. banner terjadwal yang mulai
// tengah malam tampil paling telat 01:00). Dulu 60 detik: tiap menit ada
// pengunjung/bot → halaman dibangun ulang (±1.100x/hari, baca Supabase Storage
// tiap kali), makan Active CPU Vercel Hobby yang cuma 4 jam/30 hari.
export const revalidate = 3600; // jaring pengaman; simpan di admin memanggil revalidatePath (langsung tampil)

export default function Home() {
  return <HomePage lang="id" />;
}
