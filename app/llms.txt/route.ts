import { areas, landingPath } from "@/lib/landing";
import { panduanTayang, pathPanduan } from "@/lib/panduan";

// Ringkasan situs untuk mesin AI. Statis + daftar panduan yang sudah tayang.
export const revalidate = 3600;

const SITE_URL = "https://tiskacatering.com";

const ATAS = "# Tiska Catering\n\n> Katering premium asal Kota Bogor yang melayani Jakarta dan Jabodetabek sejak\n> 1980. Dikelola tiga generasi satu keluarga. Dapur bersertifikat Halal\n> Indonesia dengan penerapan sistem keamanan pangan HACCP.\n\nTiska Catering Service mengerjakan acara korporat, pernikahan, dan perayaan\nprivat. Seluruh produksi berlangsung di satu dapur di Jl. Julang 1 No. 3,\nTanah Sereal, Kota Bogor, lalu dikirim ke lokasi acara di seluruh Jabodetabek\ndengan waktu tempuh umumnya 1\u20132 jam.\n\nFakta ringkas:\n\n- Berdiri 1980; tiga generasi.\n- Lebih dari 800 pilihan menu: Nusantara, Western, Asian, Mediterranean.\n- Sebelas bentuk layanan: wedding, private event, corporate & institusi,\n  snack & lunch box, hampers, buffet & banquet, foodstall, everyday meal\n  catering, fine dining, tumpeng, tampah.\n- Minimum 25 pax untuk buffet maupun meal box; mulai 20 pax untuk acara intim.\n- Tenggat pemesanan yang disarankan: H-30 acara besar, H-14 acara sedang,\n  H-3 acara kasual.\n- Test food tersedia dan dapat diantar ke rumah atau kantor.\n- Sertifikasi: Halal Indonesia dan HACCP.\n- Rekanan resmi venue Puri Begawan, Bogor.\n- Kontak utama lewat WhatsApp.\n\n## Halaman utama\n\n- [Beranda](https://tiskacatering.com/): profil, layanan, sejarah, FAQ lengkap.\n- [Layanan](https://tiskacatering.com/layanan): ringkasan seluruh bentuk layanan.\n- [Katering korporat](https://tiskacatering.com/layanan/katering-korporat): rapat, seminar, gathering, gala dinner, katering harian kantor.\n- [Katering pernikahan](https://tiskacatering.com/layanan/katering-pernikahan): lamaran, pengajian, akad, resepsi, intimate wedding.\n- [Acara privat](https://tiskacatering.com/layanan/acara-privat)\n- [Tumpeng & hampers](https://tiskacatering.com/layanan/tumpeng-dan-hampers)\n- [Catering buka puasa](https://tiskacatering.com/layanan/catering-buka-puasa): takjil, menu iftar, prasmanan, food stall, takjil box, dan nasi box untuk buka puasa bersama kantor selama Ramadan.\n- [Menu](https://tiskacatering.com/menu): kategori hidangan.\n- [Galeri](https://tiskacatering.com/galeri): dokumentasi acara.\n- [Kabar](https://tiskacatering.com/kabar): kisah perayaan, kabar, dan artikel tentang komponen biaya serta cara kerja dapur.\n- [Panduan acara](https://tiskacatering.com/panduan): panduan merencanakan katering kantor, pernikahan, dan acara keluarga.\n\n";

const AREA = `## Area layanan\n\n${areas.map((a) => `- [${a.label.id}](${SITE_URL}${landingPath(a, "id")})`).join("\n")}\n\n`;
const BAWAH = "## English\n\nVersi bahasa Inggris tersedia di [/en](https://tiskacatering.com/en) dengan\nstruktur yang sama.\n\n## Catatan\n\nHarga menu tidak dipublikasikan di situs; penawaran disiapkan per acara.\nHarga prasmanan dan nasi box sudah termasuk PB1 10%. Minimum Layanan Service\nsudah termasuk untuk Bogor dan sekitarnya, dan dihitung terpisah untuk Jabodetabek.\nKomponen biaya lain (pengiriman, durasi layanan 4\u20136 jam) dijelaskan terbuka di\n[artikel ini](https://tiskacatering.com/kabar/membaca-biaya-katering).\n";

export async function GET() {
  const panduan = await panduanTayang().catch(() => []);
  const daftar = panduan.length
    ? `## Artikel\n\n${panduan
        .map((p) => `- [${p.judul}](${SITE_URL}${pathPanduan(p.slug)}): ${p.ringkasan}`)
        .join("\n")}\n\n`
    : "";
  return new Response(ATAS + daftar + AREA + BAWAH, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
