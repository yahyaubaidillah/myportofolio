# Personal Portfolio — M. Yahya Ubaidillah

A bilingual personal portfolio website built with React and Vite. The site presents professional experience, education, skills, selected projects, and contact information in Indonesian and English.

## Tech Stack

- React 19
- Vite 8
- JavaScript (ES modules / JSX)
- Tailwind CSS 4
- Framer Motion
- Lucide React

## Features

- Indonesian / English language switch with saved preference
- Responsive portfolio sections: profile, about, education, experience, skills, projects, and contact
- Project category filters and project-detail modal
- Project-specific live demo links
- Downloadable CV
- Motion effects and responsive navigation

## Featured Project: WORKLOG

**WORKLOG — Employee Activity & Performance Monitoring** is presented as a portfolio demo.

- Live demo: https://worklog-infranexia.vercel.app/
- Project focus: daily work planning, work-item tracking, evidence documentation, employee/team monitoring, and productivity analytics
- Stack: Next.js, React, TypeScript, Supabase/PostgreSQL, Tailwind CSS, Recharts, and Vercel
- The WORKLOG source repository is currently private. Demo data is not intended to represent real company operations.

## Project Structure

```text
public/
  M-Yahya-Ubaidillah-CV.pdf
  worklog-analytics.webp
src/
  assets/
  context/
    LanguageContext.jsx
  data/
    portfolioData.js
    translations.js
  hooks/
    useLanguage.js
  App.jsx
  App.css
  index.css
  main.jsx
index.html
vite.config.js
package.json
```

## Run Locally

Requirements: Node.js 22.12+ (or a compatible supported LTS release), and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Validate and Build

```bash
npm run lint
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Update Portfolio Content

Most portfolio content is maintained in `src/data/portfolioData.js`:

- Add or edit project entries in `portfolioData.projects`.
- Use `category.id` values `application` or `research` to match the current filters.
- Provide `description` and `detail` in both `id` and `en`.
- Add `demoUrl` when a live demo is available.
- Add `image` using a path under `public/` when a project screenshot is available.
- Add `sourceNote` when source-code access needs an explanation.

The visible labels for project actions and other interface text are in `src/data/translations.js`.

## Deployment

This project is configured as a Vite application. Connect the GitHub repository to Vercel and use the standard Vite settings:

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

Push changes to the connected production branch to trigger a deployment, after verifying the build locally.

---

# Portofolio Pribadi — M. Yahya Ubaidillah

Website portofolio bilingual yang dibangun menggunakan React dan Vite untuk menampilkan pengalaman profesional, pendidikan, keahlian, proyek, dan informasi kontak dalam Bahasa Indonesia dan Bahasa Inggris.

## Teknologi

- React 19
- Vite 8
- JavaScript (ES modules / JSX)
- Tailwind CSS 4
- Framer Motion
- Lucide React

## Fitur

- Pergantian Bahasa Indonesia / Inggris dengan preferensi tersimpan
- Bagian profil, tentang, pendidikan, pengalaman, keahlian, proyek, dan kontak
- Filter kategori proyek dan modal detail proyek
- Tautan live demo untuk masing-masing proyek
- Unduh CV
- Animasi dan navigasi responsif

## Project Unggulan: WORKLOG

**WORKLOG — Employee Activity & Performance Monitoring** ditampilkan sebagai demo portofolio.

- Demo: https://worklog-infranexia.vercel.app/
- Fokus: perencanaan kerja harian, pencatatan pekerjaan, dokumentasi evidence, monitoring pegawai/tim, dan analitik produktivitas
- Teknologi: Next.js, React, TypeScript, Supabase/PostgreSQL, Tailwind CSS, Recharts, dan Vercel
- Repository source code WORKLOG saat ini bersifat privat. Data demo tidak dimaksudkan untuk merepresentasikan operasional perusahaan yang sebenarnya.

## Menjalankan Secara Lokal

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

Konten portofolio dikelola terutama melalui `src/data/portfolioData.js`, sedangkan label antarmuka bilingual dikelola melalui `src/data/translations.js`.
