"use client";

import { useEffect } from "react";

/** Catat satu klik WhatsApp (dibaca Tiska Ops). Halaman admin tidak dihitung: itu tim Tiska, bukan calon klien. */
export function catatWa(tombol: string) {
  const halaman = location.pathname;
  if (halaman.startsWith("/admin")) return;
  navigator.sendBeacon?.("/api/wa-klik", JSON.stringify({ halaman, tombol }));
}

/** Satu pendengar untuk semua tautan wa.me di situs — tombol baru otomatis ikut terhitung. */
export default function WaKlik() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href*='wa.me/']");
      if (a) catatWa(a.getAttribute("aria-label") || a.textContent?.replace(/\s+/g, " ").replace(/[→↗›]+$/, "").trim() || "");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
