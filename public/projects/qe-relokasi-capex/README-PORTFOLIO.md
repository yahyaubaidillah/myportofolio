# QE Relokasi Capex 2026 — Portfolio Visual Assets

Paket visual ini mendokumentasikan dashboard monitoring, sumber data, proses implementasi, statistik aktivitas QC, dan rekonsiliasi RAB Usulan terhadap RAB Final.

## Isi paket

| File | Konten | Caption yang disarankan |
|---|---|---|
| `00-contact-sheet-preview.jpg` | Pratinjau visual dashboard | Dashboard monitoring QE Relokasi Capex |
| `01-dashboard-overview-macos.png` | Dashboard operasional, KPI, filter, distribusi status, dan progres instalasi | Dashboard monitoring operasional |
| `02-pivot-dashboard-macos.png` | Empat panel rekap pivot | Rekap pivot regional, progres instalasi, dokumen NDE, dan status Smile |
| `03-project-detail-macos.png` | Daftar pekerjaan dan kontrol export | Tabel pekerjaan dan export sesuai tampilan |
| `04-progress-history-h7-macos.png` | Riwayat progres tujuh hari | Monitoring perubahan progres H-7 |
| `05-apps-script-implementation-macos.png` | Struktur file dan cuplikan implementasi Apps Script | Implementasi dashboard dan alur sinkronisasi |
| `06-google-sheets-source-data-macos.png` | Struktur spreadsheet sumber | Struktur data sumber monitoring |
| `07-qc-capex-statistics-yahya.png` | Statistik aktivitas QC pada baris pemilik portofolio | Statistik aktivitas QC CAPEX |
| `08-aiss-capex-closed-summary.png` | Ringkasan kolom CLOSED dari AISS | 12.882 LOP CLOSED dan nilai RAB Final |
| `09-rab-usulan-final-reconciliation.png` | Total rekonsiliasi RAB Usulan dan RAB Final | Penurunan bersih nilai RAB pada data dengan pasangan lengkap |

## Hasil rekonsiliasi QC CAPEX

- AISS mencatat 12.882 LOP dengan status CLOSED.
- 12.881 record memiliki pasangan nilai RAB Usulan dan RAB Final yang lengkap.
- 1 record tanpa nilai RAB Final dikecualikan dari perhitungan perbandingan.
- RAB Usulan pada pasangan lengkap: Rp74.355.940.312.
- RAB Final: Rp60.585.862.383.
- Penurunan bersih agregat: Rp13.770.077.929 atau 18,52% dari RAB Usulan.
- 4.503 LOP memiliki RAB Final lebih rendah, 1.449 LOP memiliki RAB Final lebih tinggi, dan 6.929 LOP tidak berubah.

Angka tersebut adalah penurunan bersih nilai RAB Usulan terhadap RAB Final, bukan bukti penghematan kas yang telah terealisasi. Perhitungan memasukkan kenaikan nilai pada LOP tertentu dan tidak mengasumsikan semua LOP mengalami penurunan.

## Privasi dan publikasi

- Evidence `08` hanya menampilkan header dan total kolom CLOSED; rincian regional dan baris pekerjaan disembunyikan.
- Evidence `09` hanya menampilkan header kolom rekonsiliasi dan baris total; ID LOP, nama branch, serta nilai per pekerjaan tidak ditampilkan.
- Screenshot `07` hanya menampilkan statistik aktivitas QC pemilik portofolio.
- Pastikan publikasi angka agregat dan penggunaan logo/identitas perusahaan telah sesuai izin serta kebijakan internal.
- Jangan menampilkan data operasional, identitas pekerjaan, dokumen, atau komentar internal yang tidak disetujui untuk publikasi.

## Deskripsi singkat proyek

QE Relokasi Capex 2026 merupakan dashboard monitoring berbasis Google Apps Script dan Google Sheets untuk menyajikan rekap pivot, pencarian dan filter pekerjaan, export CSV/Excel, pembaruan progres, serta riwayat perubahan H-7. Proses QC melengkapi dashboard dengan review RAB/BOQ, validasi volume dan biaya, serta rekonsiliasi RAB Usulan terhadap RAB Final dengan tetap menjaga ruang lingkup dan spesifikasi teknis Telkom.
