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
- Use `category.id` values `application` or `research` for the current project filters.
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
