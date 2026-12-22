"""Bikin template unduhan gratis untuk artikel panduan → public/unduh/*.xlsx.

Jalankan: python3 scripts/buat-template-unduhan.py [rapat|bukber]  (tanpa argumen = semua)
Pola diambil dari Tetra (lead magnet Excel di artikel). Tanpa angka harga:
kolom kuning diisi pengguna dari penawaran vendor.
"""
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

OUT = Path(__file__).resolve().parent.parent / "public" / "unduh"
GELAP = PatternFill("solid", fgColor="2F3A2F")
ISI = PatternFill("solid", fgColor="FFF4D6")  # sel kuning = diisi pengguna
TOTAL = PatternFill("solid", fgColor="EEF3EA")
PUTIH = Font(color="FFFFFF", bold=True)
TEBAL = Font(bold=True)
JUDUL = Font(bold=True, size=14)
KECIL = Font(italic=True, size=9, color="666666")
GARIS = Border(*(Side(style="thin", color="D0D0D0"),) * 4)
RP = '"Rp"#,##0'
PERSEN = "0%"
FOOTER = "Template gratis dari Tiska Catering · tiskacatering.com/panduan/rab-konsumsi-rapat"


def header(ws, row, labels):
    for i, t in enumerate(labels, 1):
        c = ws.cell(row, i, t)
        c.fill, c.font, c.border = GELAP, PUTIH, GARIS
        c.alignment = Alignment(wrap_text=True, vertical="center")


def isian(c, fmt=None):
    c.fill, c.border = ISI, GARIS
    if fmt:
        c.number_format = fmt


def ya_tidak(ws, ref):
    dv = DataValidation(type="list", formula1='"Ya,Tidak"', allow_blank=False)
    ws.add_data_validation(dv)
    dv.add(ref)


def lebar(ws, widths):
    for col, w in widths.items():
        ws.column_dimensions[col].width = w


def mulai(wb):
    ws = wb.active
    ws.title = "Mulai di sini"
    baris = [
        ("Template RAB Konsumsi Rapat", JUDUL),
        ("Rencana anggaran biaya (RAB) makan, kudapan, dan minum untuk rapat, pelatihan, atau seminar.", None),
        ("", None),
        ("Cara pakai", TEBAL),
        ("1. Buka lembar RAB Konsumsi. Isi sel kuning: nama kegiatan, jumlah peserta, panitia, hari, dan cadangan porsi.", None),
        ("2. Isi harga satuan tiap baris dari penawaran vendor. Volume dan jumlah terhitung otomatis.", None),
        ("3. Baris yang tidak dipakai biarkan harga satuannya kosong.", None),
        ("4. Pilih Ya/Tidak: apakah harga penawaran sudah termasuk PB1 dan service charge. Bila belum, isi persennya.", None),
        ("5. Sedang memilih vendor? Pakai lembar Bandingkan vendor supaya penawaran dibandingkan dengan dasar yang sama.", None),
        ("6. Untuk instansi pemerintah: lembar Pagu SBM mencocokkan harga satuan dengan Standar Biaya Masukan.", None),
        ("", None),
        ("Catatan", TEBAL),
        ("• Satuan OK (orang-kali) = jumlah orang × berapa kali disajikan × jumlah hari.", None),
        ("• Cadangan porsi umumnya 5–10% untuk tamu tambahan, pembicara, dan sopir.", None),
        ("• PPh 23 (2%) dipotong saat membayar vendor berbadan usaha, bukan ditambahkan ke anggaran.", None),
        ("• Penjelasan lengkap: tiskacatering.com/panduan/rab-konsumsi-rapat", None),
        ("", None),
        (FOOTER, KECIL),
    ]
    for i, (t, f) in enumerate(baris, 1):
        c = ws.cell(i, 1, t)
        if f:
            c.font = f
    lebar(ws, {"A": 110})


def rab(wb):
    ws = wb.create_sheet("RAB Konsumsi")
    ws["A1"] = "RAB Konsumsi Rapat"
    ws["A1"].font = JUDUL
    info = [
        ("Nama kegiatan", None, None),
        ("Tanggal", None, None),
        ("Tempat", None, None),
        ("Jumlah peserta", 0, "#,##0"),
        ("Panitia & pembicara", 0, "#,##0"),
        ("Jumlah hari", 1, "#,##0"),
        ("Cadangan porsi", 0.05, PERSEN),
    ]
    for i, (label, nilai, fmt) in enumerate(info, 3):
        ws.cell(i, 1, label).font = TEBAL
        c = ws.cell(i, 2, nilai)
        isian(c, fmt)
    # B6 peserta, B7 panitia, B8 hari, B9 cadangan
    ws["A10"], ws["B10"] = "Total orang", "=B6+B7"
    ws["A11"], ws["B11"] = "Porsi dipesan (dengan cadangan)", "=ROUNDUP(B10*(1+B9),0)"
    for r in (10, 11):
        ws.cell(r, 1).font = TEBAL
        ws.cell(r, 2).fill = TOTAL
        ws.cell(r, 2).number_format = "#,##0"

    header(ws, 13, ["No", "Uraian", "Orang", "Kali per hari", "Hari", "Volume",
                    "Satuan", "Harga satuan", "Jumlah", "Keterangan"])
    # (uraian, orang, kali/hari, satuan, keterangan)
    pos = [
        ("Coffee break pagi", "=$B$11", 1, "OK", "Kudapan 2–3 jenis + kopi/teh"),
        ("Makan siang", "=$B$11", 1, "OK", "Prasmanan atau set menu"),
        ("Coffee break sore", "=$B$11", 1, "OK", "Rapat sehari penuh"),
        ("Makan malam", "=$B$11", 0, "OK", "Isi 1 bila rapat sampai malam / menginap"),
        ("Nasi box panitia & sopir", 0, 1, "box", "Bila panitia makan terpisah"),
        ("Snack box tambahan", 0, 1, "box", "Tamu tambahan, dibawa pulang"),
        ("Air mineral", 0, 1, "dus", "Bila belum termasuk paket"),
        ("Pengiriman / transport", 1, 1, "kali", "Di luar area layanan vendor"),
        ("Sewa alat tambahan", 1, 1, "paket", "Meja, taplak, alat saji di luar standar"),
        ("Lain-lain", 0, 1, "paket", ""),
    ]
    awal = 14
    for i, (uraian, orang, kali, satuan, ket) in enumerate(pos):
        r = awal + i
        ws.cell(r, 1, i + 1)
        ws.cell(r, 2, uraian)
        isian(ws.cell(r, 3, orang), "#,##0")
        isian(ws.cell(r, 4, kali), "#,##0")
        isian(ws.cell(r, 5, "=$B$8"), "#,##0")
        ws.cell(r, 6, f"=C{r}*D{r}*E{r}").number_format = "#,##0"
        ws.cell(r, 7, satuan)
        isian(ws.cell(r, 8), RP)
        ws.cell(r, 9, f"=F{r}*H{r}").number_format = RP
        ws.cell(r, 10, ket).font = KECIL
        for col in (1, 2, 6, 7, 9, 10):
            ws.cell(r, col).border = GARIS
    akhir = awal + len(pos) - 1

    r = akhir + 2
    s = r  # subtotal
    ws.cell(s, 8, "Subtotal").font = TEBAL
    ws.cell(s, 9, f"=SUM(I{awal}:I{akhir})")

    ws.cell(s + 1, 2, "Harga sudah termasuk PB1?")
    isian(ws.cell(s + 1, 3, "Ya"))
    ya_tidak(ws, f"C{s + 1}")
    ws.cell(s + 1, 4, "Tarif")
    isian(ws.cell(s + 1, 5, 0.1), PERSEN)
    ws.cell(s + 1, 8, "PB1")
    ws.cell(s + 1, 9, f'=IF(C{s + 1}="Tidak",I{s}*E{s + 1},0)')

    ws.cell(s + 2, 2, "Harga sudah termasuk service charge?")
    isian(ws.cell(s + 2, 3, "Ya"))
    ya_tidak(ws, f"C{s + 2}")
    ws.cell(s + 2, 4, "Tarif")
    isian(ws.cell(s + 2, 5, 0), PERSEN)
    ws.cell(s + 2, 8, "Service charge")
    ws.cell(s + 2, 9, f'=IF(C{s + 2}="Tidak",I{s}*E{s + 2},0)')

    ws.cell(s + 3, 8, "TOTAL ANGGARAN").font = TEBAL
    ws.cell(s + 3, 9, f"=I{s}+I{s + 1}+I{s + 2}").font = TEBAL
    ws.cell(s + 4, 8, "Per peserta")
    ws.cell(s + 4, 9, f'=IFERROR(I{s + 3}/B6,0)')
    for rr in range(s, s + 5):
        ws.cell(rr, 9).number_format = RP
        ws.cell(rr, 9).fill = TOTAL
        ws.cell(rr, 9).border = GARIS

    ws.cell(s + 6, 1, "PPh 23 (2%) dipotong saat membayar vendor berbadan usaha; tidak menambah anggaran.").font = KECIL
    ws.cell(s + 7, 1, FOOTER).font = KECIL
    ws.freeze_panes = "A14"
    lebar(ws, {"A": 30, "B": 34, "C": 10, "D": 12, "E": 8, "F": 10, "G": 9, "H": 16, "I": 18, "J": 40})
    return s + 3  # baris total, untuk uji


def bandingkan(wb, footer=FOOTER):
    ws = wb.create_sheet("Bandingkan vendor")
    ws["A1"] = "Bandingkan Penawaran Vendor"
    ws["A1"].font = JUDUL
    ws["A2"] = "Samakan menu, jumlah pax, dan tanggal yang diminta ke tiap vendor sebelum membandingkan total."
    ws["A2"].font = KECIL
    header(ws, 4, ["Komponen", "Vendor A", "Vendor B", "Vendor C"])
    baris = [
        ("Nama vendor", None),
        ("Harga per pax", RP),
        ("Jumlah pax yang dipesan", "#,##0"),
        ("Minimum pesanan (pax)", "#,##0"),
        ("Harga sudah termasuk PB1?", "yt"),
        ("Tarif PB1", PERSEN),
        ("Harga sudah termasuk service charge?", "yt"),
        ("Tarif service charge", PERSEN),
        ("Ongkos kirim", RP),
        ("Biaya alat / lain-lain", RP),
    ]
    for i, (label, fmt) in enumerate(baris):
        r = 5 + i
        ws.cell(r, 1, label).border = GARIS
        for col in (2, 3, 4):
            c = ws.cell(r, col)
            if fmt == "yt":
                c.value = "Ya"
                isian(c)
                ya_tidak(ws, c.coordinate)
            else:
                if label == "Tarif PB1":
                    c.value = 0.1
                elif label.startswith(("Tarif service", "Ongkos", "Biaya alat", "Minimum")):
                    c.value = 0
                isian(c, fmt)
    # 5 nama, 6 harga, 7 pax, 8 min, 9 PB1?, 10 tarif PB1, 11 SC?, 12 tarif SC, 13 ongkir, 14 lain
    ws.cell(16, 1, "Pax yang ditagih").font = TEBAL
    ws.cell(17, 1, "Total perbandingan").font = TEBAL
    ws.cell(18, 1, "Per pax setelah semua biaya").font = TEBAL
    for col in "BCD":
        ws[f"{col}16"] = f"=MAX({col}7,{col}8)"
        ws[f"{col}16"].number_format = "#,##0"
        makanan = f"{col}6*{col}16"
        ws[f"{col}17"] = (f'={makanan}*(1+IF({col}9="Tidak",{col}10,0)+IF({col}11="Tidak",{col}12,0))'
                          f"+{col}13+{col}14")
        ws[f"{col}18"] = f"=IFERROR({col}17/{col}7,0)"
        for r in (16, 17, 18):
            ws[f"{col}{r}"].fill, ws[f"{col}{r}"].border = TOTAL, GARIS
        ws[f"{col}17"].number_format = ws[f"{col}18"].number_format = RP
    header(ws, 20, ["Cek kelengkapan", "Vendor A", "Vendor B", "Vendor C"])
    for i, label in enumerate(["Sertifikat halal berlaku", "Bisa test food", "Batas ubah jumlah jelas",
                               "Invoice atas nama badan usaha"]):
        r = 21 + i
        ws.cell(r, 1, label).border = GARIS
        for col in (2, 3, 4):
            c = ws.cell(r, col, "Ya")
            isian(c)
            ya_tidak(ws, c.coordinate)
    ws.cell(26, 1, footer).font = KECIL
    lebar(ws, {"A": 40, "B": 20, "C": 20, "D": 20})


def pagu(wb):
    ws = wb.create_sheet("Pagu SBM")
    ws["A1"] = "Cek Harga terhadap Pagu SBM (instansi pemerintah)"
    ws["A1"].font = JUDUL
    ws["A2"] = ("Isi pagu dari lampiran PMK Standar Biaya Masukan yang berlaku untuk tahun anggaran Anda "
                "(TA 2026: PMK 32 Tahun 2025; TA 2027: PMK 54 Tahun 2026), sesuai provinsi tempat rapat.")
    ws["A2"].font = KECIL
    ws["A2"].alignment = Alignment(wrap_text=True)
    ws.row_dimensions[2].height = 30
    ws["A4"] = "Provinsi"
    isian(ws["B4"])
    header(ws, 6, ["Komponen", "Pagu per orang", "Harga vendor per orang", "Status"])
    for i, label in enumerate(["Makan", "Kudapan"]):
        r = 7 + i
        ws.cell(r, 1, label).border = GARIS
        isian(ws.cell(r, 2), RP)
        isian(ws.cell(r, 3), RP)
        ws.cell(r, 4, f'=IF(OR(B{r}="",C{r}=""),"Isi pagu dan harga",'
                      f'IF(C{r}<=B{r},"Sesuai pagu","Melebihi pagu "&TEXT(C{r}-B{r},"#,##0")))')
        ws.cell(r, 4).fill, ws.cell(r, 4).border = TOTAL, GARIS
    ws["A10"] = ("Bila harga vendor melebihi pagu, minta vendor menyesuaikan menu (misalnya jumlah lauk atau jenis kudapan) "
                 "sebelum harga diturunkan.")
    ws["A10"].font = KECIL
    ws["A12"] = FOOTER
    ws["A12"].font = KECIL
    lebar(ws, {"A": 34, "B": 20, "C": 24, "D": 30})


FOOTER_BUKBER = "Template gratis dari Tiska Catering · tiskacatering.com/panduan/rab-buka-puasa-bersama"


def mulai_bukber(wb):
    ws = wb.active
    ws.title = "Mulai di sini"
    baris = [
        ("Template RAB Buka Puasa Bersama", JUDUL),
        ("Rencana anggaran biaya (RAB) buka puasa bersama kantor, komunitas, atau program santunan Ramadan.", None),
        ("", None),
        ("Cara pakai", TEBAL),
        ("1. Buka lembar RAB Bukber. Isi sel kuning: nama kegiatan, karyawan yang hadir, tamu undangan, panitia, dan cadangan porsi.", None),
        ("2. Bagian A (konsumsi): volume takjil dan hidangan utama mengikuti jumlah porsi. Isi harga satuan dari penawaran vendor.", None),
        ("3. Memakai nasi box, bukan prasmanan? Ubah volume hidangan utama menjadi 0 dan isi baris nasi box.", None),
        ("4. Pilih Ya/Tidak: apakah harga penawaran sudah termasuk PB1 dan service charge (lihat tanda nett atau ++ di penawaran).", None),
        ("5. Bagian B (non-konsumsi) untuk honor penceramah, santunan, dekorasi, dan lain-lain. Baris yang tidak dipakai biarkan kosong.", None),
        ("6. Sedang memilih vendor? Pakai lembar Bandingkan vendor supaya penawaran dibandingkan dengan dasar yang sama.", None),
        ("", None),
        ("Catatan", TEBAL),
        ("• Tamu undangan (anak yatim, warga, mitra) dihitung sebagai peserta makan, ditambah bingkisan atau nasi box untuk dibawa pulang.", None),
        ("• Cadangan porsi umumnya 5–10% untuk pendamping tamu, pengisi acara, dan sopir yang tidak tercatat.", None),
        ("• Hidangan prasmanan baik dikonsumsi 4 jam sejak disajikan: minta katering tiba 1–2 jam sebelum magrib.", None),
        ("• PPh 23 (2%) dipotong saat membayar vendor berbadan usaha, bukan ditambahkan ke anggaran.", None),
        ("• Penjelasan lengkap: tiskacatering.com/panduan/rab-buka-puasa-bersama", None),
        ("", None),
        (FOOTER_BUKBER, KECIL),
    ]
    for i, (t, f) in enumerate(baris, 1):
        c = ws.cell(i, 1, t)
        if f:
            c.font = f
    lebar(ws, {"A": 118})


def rab_bukber(wb):
    ws = wb.create_sheet("RAB Bukber")
    ws["A1"] = "RAB Buka Puasa Bersama"
    ws["A1"].font = JUDUL
    info = [
        ("Nama kegiatan", None, None),
        ("Tanggal", None, None),
        ("Tempat", None, None),
        ("Karyawan / anggota yang hadir", 0, "#,##0"),
        ("Tamu undangan (anak yatim, warga, mitra)", 0, "#,##0"),
        ("Panitia, pengisi acara, sopir", 0, "#,##0"),
        ("Cadangan porsi", 0.05, PERSEN),
    ]
    for i, (label, nilai, fmt) in enumerate(info, 3):
        ws.cell(i, 1, label).font = TEBAL
        isian(ws.cell(i, 2, nilai), fmt)
    # B6 karyawan, B7 tamu, B8 panitia, B9 cadangan
    ws["A10"], ws["B10"] = "Total orang", "=B6+B7+B8"
    ws["A11"], ws["B11"] = "Porsi dipesan (dengan cadangan)", "=ROUNDUP(B10*(1+B9),0)"
    for r in (10, 11):
        ws.cell(r, 1).font = TEBAL
        ws.cell(r, 2).fill = TOTAL
        ws.cell(r, 2).number_format = "#,##0"

    kolom = ["No", "Uraian", "Volume", "Satuan", "Harga satuan", "Jumlah", "Keterangan"]

    def bagian(r0, judul, pos):
        ws.cell(r0, 1, judul).font = TEBAL
        header(ws, r0 + 1, kolom)
        awal = r0 + 2
        for i, (uraian, vol, satuan, ket) in enumerate(pos):
            r = awal + i
            ws.cell(r, 1, i + 1)
            ws.cell(r, 2, uraian)
            isian(ws.cell(r, 3, vol), "#,##0")
            ws.cell(r, 4, satuan)
            isian(ws.cell(r, 5), RP)
            ws.cell(r, 6, f"=C{r}*E{r}").number_format = RP
            ws.cell(r, 7, ket).font = KECIL
            for col in (1, 2, 4, 6, 7):
                ws.cell(r, col).border = GARIS
        return awal, awal + len(pos) - 1

    a1, z1 = bagian(13, "A. Konsumsi", [
        ("Takjil dan minuman berbuka", "=$B$11", "OK", "Kurma, kolak atau es, teh hangat, air mineral"),
        ("Hidangan utama (prasmanan)", "=$B$11", "OK", "Isi 0 bila memakai nasi box"),
        ("Food stall / gubukan", 0, "porsi", "Jumlah porsi per stall sesuai penawaran"),
        ("Nasi box (pengganti prasmanan / karyawan lapangan)", 0, "box", "Perhatikan minimum pesanan box"),
        ("Nasi box atau bingkisan dibawa pulang tamu", "=$B$7", "box", "Untuk tamu santunan dan pendampingnya"),
        ("Kudapan untuk yang tidak berpuasa", 0, "OK", "Disajikan sejak kedatangan"),
        ("Air mineral tambahan", 0, "dus", "Bila belum termasuk paket"),
        ("Pengiriman / transport", 1, "kali", "Di luar area layanan vendor"),
        ("Sewa alat tambahan", 0, "paket", "Meja, karpet lesehan, alat saji di luar standar"),
        ("Lain-lain konsumsi", 0, "paket", ""),
    ])
    s = z1 + 2
    ws.cell(s, 5, "Subtotal konsumsi").font = TEBAL
    ws.cell(s, 6, f"=SUM(F{a1}:F{z1})")
    ws.cell(s + 1, 2, "Harga sudah termasuk PB1?")
    isian(ws.cell(s + 1, 3, "Ya"))
    ya_tidak(ws, f"C{s + 1}")
    ws.cell(s + 1, 4, "Tarif")
    ws.cell(s + 1, 5, "PB1")
    isian(ws.cell(s + 1, 7, 0.1), PERSEN)
    ws.cell(s + 1, 6, f'=IF(C{s + 1}="Tidak",F{s}*G{s + 1},0)')
    ws.cell(s + 2, 2, "Harga sudah termasuk service charge?")
    isian(ws.cell(s + 2, 3, "Ya"))
    ya_tidak(ws, f"C{s + 2}")
    ws.cell(s + 2, 4, "Tarif")
    ws.cell(s + 2, 5, "Service charge")
    isian(ws.cell(s + 2, 7, 0), PERSEN)
    ws.cell(s + 2, 6, f'=IF(C{s + 2}="Tidak",F{s}*G{s + 2},0)')
    ws.cell(s + 3, 5, "Total konsumsi").font = TEBAL
    ws.cell(s + 3, 6, f"=F{s}+F{s + 1}+F{s + 2}").font = TEBAL
    for rr in range(s, s + 4):
        ws.cell(rr, 6).number_format = RP
        ws.cell(rr, 6).fill, ws.cell(rr, 6).border = TOTAL, GARIS

    a2, z2 = bagian(s + 5, "B. Non-konsumsi (bila ada)", [
        ("Honor penceramah / pengisi tausiyah", 0, "orang", ""),
        ("Santunan", "=$B$7", "orang", "Volume mengikuti jumlah tamu undangan"),
        ("Bingkisan atau goodie bag", 0, "paket", ""),
        ("Dekorasi dan backdrop", 0, "paket", ""),
        ("Sound system dan proyektor", 0, "paket", ""),
        ("Sewa tempat", 0, "kali", "Bila acara tidak di kantor"),
        ("Dokumentasi", 0, "paket", "Foto/video untuk laporan kegiatan"),
        ("Lain-lain", 0, "paket", ""),
    ])
    t = z2 + 2
    ws.cell(t, 5, "Subtotal non-konsumsi").font = TEBAL
    ws.cell(t, 6, f"=SUM(F{a2}:F{z2})")
    ws.cell(t + 1, 5, "TOTAL ANGGARAN").font = TEBAL
    ws.cell(t + 1, 6, f"=F{s + 3}+F{t}").font = TEBAL
    ws.cell(t + 2, 5, "Per orang yang hadir")
    ws.cell(t + 2, 6, f"=IFERROR(F{t + 1}/B10,0)")
    for rr in range(t, t + 3):
        ws.cell(rr, 6).number_format = RP
        ws.cell(rr, 6).fill, ws.cell(rr, 6).border = TOTAL, GARIS
    ws.cell(t + 4, 1, "PPh 23 (2%) dipotong saat membayar vendor berbadan usaha; tidak menambah anggaran.").font = KECIL
    ws.cell(t + 5, 1, FOOTER_BUKBER).font = KECIL
    lebar(ws, {"A": 38, "B": 44, "C": 10, "D": 10, "E": 20, "F": 18, "G": 44})
    return t + 1  # baris total, untuk uji


def buat_rapat():
    wb = Workbook()
    mulai(wb)
    rab(wb)
    bandingkan(wb)
    pagu(wb)
    path = OUT / "template-rab-konsumsi-rapat-tiska.xlsx"
    wb.save(path)
    print(path)


def buat_bukber():
    wb = Workbook()
    mulai_bukber(wb)
    rab_bukber(wb)
    bandingkan(wb, FOOTER_BUKBER)
    path = OUT / "template-rab-buka-puasa-bersama-tiska.xlsx"
    wb.save(path)
    print(path)


def main():
    import sys

    OUT.mkdir(parents=True, exist_ok=True)
    pilih = sys.argv[1:] or ["rapat", "bukber"]
    if "rapat" in pilih:
        buat_rapat()
    if "bukber" in pilih:
        buat_bukber()


if __name__ == "__main__":
    main()
