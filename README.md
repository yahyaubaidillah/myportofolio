# M. Yahya Ubaidillah — Personal Portfolio

A bilingual personal portfolio website built with React and Vite. It presents professional experience, education, technical skills, selected applications and research, and contact information in Indonesian and English.

## Featured Project: WORKLOG

**WORKLOG — Employee Activity & Performance Monitoring** is a web application developed to support employee activity and performance monitoring within the **Infranexia by Telkom Indonesia** work environment.

The public portfolio deployment is a **demo environment** for exploring the product workflow and interface. Demo accounts and sample records are not company operational data.

- **Live demo:** https://worklog-infranexia.vercel.app/
- **Portfolio role:** Full-Stack Developer / Project Development
- **Primary workflows:** employee daily work, check-in, progress and duration tracking, before-and-after evidence, activity targets, team monitoring, employee management, productivity analytics, activity history/audit trail, and notifications.
- **WORKLOG source repository:** private.

### WORKLOG technology stack

- Next.js 16 and React 19
- TypeScript
- Supabase and PostgreSQL
- Row Level Security (RLS)
- Tailwind CSS 4
- Recharts
- Web Push
- jsPDF and XLSX
- Vercel

### WORKLOG screenshot gallery

The project-detail modal displays the following screenshots from `public/projects/worklog/`:

| File | Showcase |
| --- | --- |
| `01-worklog-daily-work-employee.png` | Employee daily work workspace |
| `02-worklog-evidence-before-after-employee.png` | Before-and-after evidence review |
| `03-worklog-employee-evidence-upload.png` | Employee evidence upload workflow |
| `04-worklog-employee-analytics.png` | Individual work analytics |
| `05-worklog-admin-team-monitoring.png` | Administrator team monitoring dashboard |
| `06B-worklog-admin-employee-performance-activity.png` | Employee performance and activity analytics |
| `07-worklog-admin-employee-management.png` | Employee management |
| `08-worklog-admin-target-activity-management.png` | Activity target management |
| `09-worklog-admin-activity-history-audit-trail.png` | Activity history and audit trail |
| `10-worklog-notification-settings.png` | Notification and reminder settings |

## Featured Project: QE Relokasi Capex 2026

**QE Relokasi Capex 2026 – Project Monitoring Dashboard** is an internal web app designed and developed end-to-end to make project progress, pivot summaries, exports, and seven-day progress history easier to review.

- **Role:** End-to-End Designer & Developer
- **Technology:** Google Apps Script, Google Sheets, HTML, CSS, and JavaScript
- **Main workflows:** clickable pivot summaries (regional, installation progress, NDE documents by batch, and Smile status), detail-table search/filter/sort, CSV/Excel export based on the active view, H-7 progress history, standardized progress editing, dated comments, save verification, and change logging.
- **Architecture:** browser-based Web App → Google Apps Script → main project spreadsheet plus a mirror spreadsheet for supporting data and logs.
- **Demo access:** limited / upon request after access permissions and publication approval are verified.

The seven screenshots in `public/projects/qe-relokasi-capex/` cover the operational dashboard, pivot summaries, detail table, H-7 history, Apps Script editor, and source spreadsheet. They are framed in a consistent macOS-style browser presentation. Selected account identifiers, project IDs, LOP names, document references, financial values, and operational comments have been obscured. The Apps Script editor image is a code-editor excerpt, not a complete source-code export. The direct public demo link is intentionally disabled in the portfolio until Google access permissions, data sanitization, and publication approval are confirmed. A seventh, sanitized image shows only the user's own CAPEX QC statistics row and the table headers; other employees' rows are excluded. The statistics snapshot records 3,203 LOP in the Total column, IDR 63,445,456,272 in the Total value column, and 5,886 actions. The Return and Approved category figures are shown separately as recorded in the source. These values represent recorded activity/value, not a verified savings amount. Outcomes are described qualitatively; no unmeasured time-saving or productivity percentages are claimed.

**My contribution:** I translated the monitoring workflow into a browser-based dashboard, reviewed the source spreadsheet structure, designed the user interface, and developed the Google Apps Script / Google Sheets flow for pivot summaries, filtering, sorting, exports, standardized progress updates, save verification, and H-7 history. The dashboard adds a more accessible monitoring layer without replacing the operational spreadsheet as the source of record.

### QE Relokasi Capex screenshot gallery

| File | Showcase |
| --- | --- |
| `01-dashboard-overview-macos.png` | Operational dashboard, KPI summary, filters, status distribution, and installation progress |
| `02-pivot-dashboard-macos.png` | Interactive regional, installation progress, NDE batch, and Smile pivot summaries |
| `03-project-detail-macos.png` | Project detail table and export workflow |
| `04-progress-history-h7-macos.png` | H-7 progress history, latest comments, and edit access |
| `05-apps-script-implementation-macos.png` | Apps Script editor, project file structure, and a code excerpt |
| `06-google-sheets-source-data-macos.png` | Source spreadsheet structure with selected operational values obscured |

## Portfolio features

- Indonesian / English language switch with saved preference
- Responsive navigation and portfolio sections
- Professional profile, education, experience, and skills
- Project category filters and animated project-detail modal
- Project screenshot galleries with bilingual captions
- Live demo links
- Downloadable CV
- Responsive layout and motion effects

## Tech stack — Portfolio website

- React 19
- Vite 8
- JavaScript (ES modules / JSX)
- Tailwind CSS 4
- Framer Motion
- Lucide React

## Project structure

```text
public/
  projects/
    qe-relokasi-capex/
      01-dashboard-overview-macos.png
      02-pivot-dashboard-macos.png
      03-project-detail-macos.png
      04-progress-history-h7-macos.png
      05-apps-script-implementation-macos.png
      06-google-sheets-source-data-macos.png
    worklog/
      01-worklog-daily-work-employee.png
      02-worklog-evidence-before-after-employee.png
      03-worklog-employee-evidence-upload.png
      04-worklog-employee-analytics.png
      05-worklog-admin-team-monitoring.png
      06B-worklog-admin-employee-performance-activity.png
      07-worklog-admin-employee-management.png
      08-worklog-admin-target-activity-management.png
      09-worklog-admin-activity-history-audit-trail.png
      10-worklog-notification-settings.png
  M-Yahya-Ubaidillah-CV.pdf
src/
  assets/
  context/
  data/
    portfolioData.js
    translations.js
  hooks/
  App.jsx
  index.css
  main.jsx
index.html
vite.config.js
package.json
```

## Run locally

Requirements: Node.js 22.12+ (or a compatible supported LTS release) and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Validate and build

```bash
npm run lint
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Update portfolio content

Most profile and project information is maintained in `src/data/portfolioData.js`.

- Add or edit projects in `portfolioData.projects`.
- Use `category.id` values `application`, `dashboard`, or `research` for the project filters.
- Set `featured: true` to render a project as a full-width case-study card. Optional case-study fields include `problem`, `solution`, `architecture`, `challenges`, and `outcomes`.
- Provide localized `description`, `detail`, and `role` values using `id` and `en`.
- Add `demoUrl` when a live demo is available.
- Set `image` to the main project-card image under `public/`.
- Add a `gallery` array for project screenshots. Each item uses `src`, localized `title`, and localized `description`.
- Add `features`, `demoNotice`, or `sourceNote` when relevant.

Visible interface labels are maintained in `src/data/translations.js`.

## Deployment

This project is configured as a Vite application. Connect the GitHub repository to Vercel and use the standard Vite settings:

- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`

After updating the source, run the local validation commands and push the changes to the production branch connected to Vercel.

---

# Portofolio Pribadi — M. Yahya Ubaidillah

Website portofolio pribadi bilingual yang dibangun menggunakan React dan Vite. Website ini menampilkan profil profesional, pengalaman, pendidikan, keahlian, proyek aplikasi, riset, dan informasi kontak dalam Bahasa Indonesia dan Bahasa Inggris.

## Project Unggulan: WORKLOG

**WORKLOG — Employee Activity & Performance Monitoring** merupakan aplikasi web yang dikembangkan untuk mendukung monitoring aktivitas dan kinerja pegawai di lingkungan **Infranexia by Telkom Indonesia**.

Deployment publik yang ditautkan pada portofolio merupakan **lingkungan demo** untuk memperlihatkan alur kerja dan antarmuka aplikasi. Akun dan data demonstrasi bukan data operasional perusahaan.

- **Demo:** https://worklog-infranexia.vercel.app/
- **Peran:** Full-Stack Developer / Pengembangan Proyek
- **Alur utama:** pekerjaan harian pegawai, check-in, pelacakan progres dan durasi, evidence sebelum dan sesudah pekerjaan, target aktivitas, monitoring tim, pengelolaan pegawai, analitik produktivitas, riwayat aktivitas/audit trail, dan notifikasi.
- **Repository source code WORKLOG:** privat.

### Teknologi WORKLOG

- Next.js 16 dan React 19
- TypeScript
- Supabase dan PostgreSQL
- Row Level Security (RLS)
- Tailwind CSS 4
- Recharts
- Web Push
- jsPDF dan XLSX
- Vercel

### Galeri screenshot WORKLOG

Detail project menampilkan 10 screenshot dari folder `public/projects/worklog/`, meliputi workspace pegawai, dokumentasi evidence, analitik individu, monitoring tim, pengelolaan pegawai, target aktivitas, audit trail, dan pengaturan notifikasi.

## Project Unggulan: QE Relokasi Capex 2026

**QE Relokasi Capex 2026 – Project Monitoring Dashboard** adalah Web App internal yang dirancang dan dikembangkan end-to-end untuk memudahkan peninjauan progres proyek, rekap pivot, ekspor data, dan riwayat progres tujuh hari.

- **Peran:** Perancang & Pengembang End-to-End
- **Teknologi:** Google Apps Script, Google Sheets, HTML, CSS, dan JavaScript
- **Alur utama:** rekap pivot interaktif (regional, progres instalasi, dokumen NDE per batch, dan status Smile), pencarian/filter/sortir tabel detail, ekspor CSV/Excel sesuai tampilan, riwayat progres H-7, form edit progres baku, komentar bertanggal, verifikasi simpan, dan log perubahan.
- **Arsitektur:** Browser Web App → Google Apps Script → spreadsheet utama dan spreadsheet mirror untuk data pendukung/log.
- **Akses demo:** terbatas / atas permintaan setelah izin akses dan persetujuan publikasi diverifikasi.

Enam screenshot di `public/projects/qe-relokasi-capex/` menampilkan dashboard operasional, rekap pivot, tabel detail, riwayat H-7, editor Apps Script, dan spreadsheet sumber. Semua menggunakan framing browser bergaya macOS. Sebagian identitas akun, ID pekerjaan, nama LOP, referensi dokumen, nilai finansial, dan komentar operasional telah disamarkan. Gambar editor Apps Script merupakan cuplikan kode, bukan ekspor source code lengkap. Tautan demo langsung dinonaktifkan pada portofolio publik sampai izin akses, sanitasi data, dan persetujuan publikasi dipastikan. Dampak ditulis secara kualitatif tanpa klaim persentase penghematan waktu atau produktivitas yang belum diukur.

**Kontribusi saya:** menerjemahkan kebutuhan monitoring menjadi dashboard berbasis browser, mempelajari struktur spreadsheet sumber, merancang antarmuka, serta mengembangkan alur Google Apps Script dan Google Sheets untuk rekap pivot, filter, sortir, ekspor, pembaruan progres baku, verifikasi penyimpanan, dan riwayat H-7. Dashboard menjadi lapisan monitoring yang lebih mudah digunakan tanpa mengganti spreadsheet operasional sebagai sumber data.

### Galeri screenshot QE Relokasi Capex

| File | Tampilan |
| --- | --- |
| `01-dashboard-overview-macos.png` | Dashboard operasional, KPI, filter, distribusi status, dan progres instalasi |
| `02-pivot-dashboard-macos.png` | Rekap pivot regional, progres instalasi, dokumen NDE per batch, dan status Smile |
| `03-project-detail-macos.png` | Tabel detail pekerjaan dan alur ekspor |
| `04-progress-history-h7-macos.png` | Riwayat progres H-7, komentar terakhir, dan akses edit |
| `05-apps-script-implementation-macos.png` | Editor Apps Script, struktur file project, dan cuplikan kode |
| `06-google-sheets-source-data-macos.png` | Struktur spreadsheet sumber dengan nilai operasional tertentu disamarkan |

## Fitur website portofolio

- Pergantian Bahasa Indonesia / Inggris dengan preferensi tersimpan
- Navigasi responsif
- Profil, pendidikan, pengalaman, dan keahlian
- Filter kategori proyek dan modal detail proyek
- Galeri screenshot proyek dengan keterangan bilingual
- Tautan demo langsung
- Unduh CV
- Layout responsif dan animasi antarseksi

## Teknologi website portofolio

- React 19
- Vite 8
- JavaScript (ES modules / JSX)
- Tailwind CSS 4
- Framer Motion
- Lucide React

## Menjalankan secara lokal

Persyaratan: Node.js 22.12+ atau versi LTS yang kompatibel dan npm.

```bash
npm install
npm run dev
```

Jalankan pemeriksaan dan build produksi dengan:

```bash
npm run lint
npm run build
npm run preview
```

Hasil build produksi dibuat pada folder `dist/`.

## Memperbarui konten portofolio

Sebagian besar informasi profil dan project dikelola melalui `src/data/portfolioData.js`.

- Tambahkan atau ubah project pada `portfolioData.projects`.
- Gunakan `category.id` bernilai `application` atau `research` untuk filter yang tersedia.
- Isi `description`, `detail`, dan `role` dalam bahasa Indonesia (`id`) dan Inggris (`en`).
- Tambahkan `demoUrl` jika project memiliki demo yang dapat diakses.
- Gunakan `image` untuk gambar utama kartu project dari folder `public/`.
- Tambahkan array `gallery` untuk screenshot. Setiap item memiliki `src`, `title`, dan `description` bilingual.
- Tambahkan `features`, `demoNotice`, atau `sourceNote` jika diperlukan.

Label antarmuka bilingual dikelola melalui `src/data/translations.js`.

## Deployment

Website menggunakan Vite dan dapat di-deploy melalui Vercel dengan konfigurasi:

- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`

Sebelum push ke branch produksi yang terhubung ke Vercel, jalankan pemeriksaan dan build lokal terlebih dahulu.


## V4 — Hybrid IT Professional Positioning

The profile and experience sections are aligned to the supplied CV:
- Hybrid IT Professional positioning across Project Monitoring, Quality Assurance, and Application Development.
- Quality Control at Telkom Indonesia (2022–Present), Android Developer at Enviro Facility Service (2021–2022), and Informatics Lecturer at Universitas Maarif Hasyim Latif (2024–Present).
- Education periods and thesis titles are displayed from the CV.
- Skills are grouped into operational/QC capabilities, Android development and testing, digital tools, and technologies used in the featured projects.
- CV-backed master’s and bachelor’s thesis topics are included as academic projects, without inventing methodology or findings.
- Two additional research topics (SVM/TF-IDF and LSTM) remain in the source data but are hidden from the public project list pending confirmation and supporting evidence.
- QE Relokasi Capex direct demo access is disabled until the internal spreadsheet access and publication approval are confirmed.
- WORKLOG remains explicitly labelled as a portfolio demo/MVP. Scheduled push delivery is not described as production-verified.

No certifications, publication records, measured business impact, or unverified proficiency ratings have been added.


## V5 — CAPEX QC Statistics and Operational WORKLOG

- Added the user's CAPEX QC statistics from the supplied screenshot:
  - Total column: 3,203 LOP, IDR 63,445,456,272, and 5,886 actions.
  - Return: 1,803 LOP, IDR 40,835,222,847, and 3,342 actions.
  - Approved: 2,501 LOP, IDR 22,610,233,425, and 2,544 actions.
- Added a sanitized evidence image containing only the user's row and table headers; other employees' rows are not included.
- Added a metrics section to the QE Relokasi Capex project detail.
- Added the user's qualitative contribution in controlling potential RAB escalation while maintaining compliance with Telkom specifications.
- Explicitly states that the screenshot does not prove a quantified savings amount. Actual savings requires paired initial-proposal and final-RAB values for the same LOP.
- Updated WORKLOG to state it has been used in operational workflows; the public portfolio demo remains separate and uses sample data.
- Changed Informatics Lecturer period to 2024–2025.
- Restored SVM + TF-IDF and LSTM projects as previously worked-on projects, without inventing datasets or evaluation metrics.


## Experience data correction
The Informatics Lecturer period is 2024–2025 in the portfolio data and embedded CV. The CV date was corrected without changing the other CV content.
