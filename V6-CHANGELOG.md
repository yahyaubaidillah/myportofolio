# Portfolio V6 — CAPEX QC Reconciliation Evidence

## Ringkasan
- Menambahkan analisis rekonsiliasi RAB Usulan vs RAB Final pada studi kasus QE Relokasi Capex 2026.
- Memisahkan statistik aktivitas QC dari analisis nilai RAB agar tidak tercampur.
- Menambahkan dua evidence visual yang hanya menampilkan ringkasan agregat dan menyembunyikan rincian per pekerjaan.
- Menambahkan versi Bahasa Indonesia dan Inggris untuk seluruh metrik dan penjelasan baru.

## Angka yang digunakan
- AISS CLOSED: 12.882 LOP.
- Pasangan nilai RAB lengkap: 12.881 LOP.
- 1 record tanpa RAB Final dikecualikan.
- RAB Usulan: Rp74.355.940.312.
- RAB Final: Rp60.585.862.383.
- Penurunan bersih: Rp13.770.077.929 (18,52%).
- RAB Final lebih rendah: 4.503 LOP, penurunan Rp15.972.191.786.
- RAB Final lebih tinggi: 1.449 LOP, kenaikan Rp2.202.113.857.
- Tidak berubah: 6.929 LOP.

## File yang berubah
- `src/App.jsx` — menampilkan panel rekonsiliasi RAB pada detail proyek.
- `src/data/portfolioData.js` — menambah data rekonsiliasi, breakdown, narasi kontribusi, dan dua item galeri.
- `public/projects/qe-relokasi-capex/08-aiss-capex-closed-summary.png` — evidence AISS CLOSED yang disanitasi.
- `public/projects/qe-relokasi-capex/09-rab-usulan-final-reconciliation.png` — evidence total RAB yang disanitasi.
- `public/projects/qe-relokasi-capex/README-PORTFOLIO.md` — dokumentasi aset dan metodologi ringkas.

## Catatan interpretasi
Penurunan Rp13.770.077.929 adalah selisih agregat RAB Usulan dan RAB Final pada 12.881 pasangan nilai lengkap, bukan penghematan kas yang telah terealisasi. Hasil bersih telah memperhitungkan LOP dengan nilai RAB Final lebih tinggi dan yang tidak berubah. Penyesuaian QC harus tetap memenuhi ruang lingkup, kuantitas, dan spesifikasi teknis Telkom.

## Verifikasi lokal
Jalankan `npm run build` dan `npm run lint` dari root repository sebelum commit. Periksa detail proyek pada desktop dan mobile, termasuk galeri evidence dan bahasa Indonesia/Inggris.
