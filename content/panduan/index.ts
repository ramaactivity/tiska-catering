import type { Panduan } from "../../lib/panduan/types.ts";
import syaratCateringPerusahaan from "./syarat-catering-perusahaan.ts";
import menuCoffeeBreakRapat from "./menu-coffee-break-rapat.ts";
import testFoodCateringPernikahan from "./test-food-catering-pernikahan.ts";
import menghitungPorsiPrasmanan from "./menghitung-porsi-prasmanan.ts";
import menuCateringHarianKantor from "./menu-catering-harian-kantor.ts";
import bedaPrasmananDanGubukan from "./beda-prasmanan-dan-gubukan.ts";
import menuCateringLamaran from "./menu-catering-lamaran.ts";
import caraCekCateringHalal from "./cara-cek-catering-halal.ts";

// Registri panduan. Tambah artikel baru di sini; tayang otomatis saat tanggal `terbit` (WIB) tiba.
// Jadwal & rencana topik: docs/09-artikel-seo-geo.md.
export const semuaPanduan: Panduan[] = [
  syaratCateringPerusahaan,
  menuCoffeeBreakRapat,
  testFoodCateringPernikahan,
  menghitungPorsiPrasmanan,
  menuCateringHarianKantor,
  bedaPrasmananDanGubukan,
  menuCateringLamaran,
  caraCekCateringHalal,
];
