# Ashraf Khan — Developer Portfolio

Bilingual (English & Arabic RTL) full-stack developer portfolio built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

---

## Features

- **Bilingual & Full RTL Support**: English at root (`/`) and Arabic under `/ar` with automatic `dir="rtl"`, `lang`, and self-hosted `Onest` and `IBM Plex Sans Arabic` fonts.
- **Dark & Light Themes**: Instant theme initialization script (no flash of unstyled content) with persistent `localStorage` preference.
- **Interactive Bento Home**: Projects showcase, draggable/clickable photo deck, dual-direction skills marquee, achievements folder stack, career logos marquee, and live-scrolling testimonials card.
- **Project Case Studies**: Dedicated detail pages (`/projects/[slug]`) with screenshot carousel, fullscreen lightbox, tech stack icons, live demo & source links, and contextual career/education chips.
- **Career, Skills & Achievements**: Filterable skills grid by category (`All`, `Main`, `Frontend`, `Backend`, `Database`, `Tools`), work/education timeline, and certificate preview modal.
- **Testimonials Showcase**: Featured autoplay carousel with keyboard/touch controls, pause/resume toggle, and topic filter tabs.
- **Contact Pipeline**: Validated contact form with honeypot spam check, `Ctrl + Enter` submit shortcut, and `/api/contact` relay via FormSubmit (with local JSONL fallback during offline development).
- **SEO & AI-Readable Endpoints**: Per-page Open Graph/Twitter metadata, Schema.org JSON-LD, dynamic `sitemap.xml` & `robots.txt`, and a `/api/md?path=...` Markdown representation endpoint.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI & Styling**: React 19, TypeScript, Tailwind CSS v4, CSS Modules, Lucide React
- **Tooling**: ESLint 9 (`eslint-config-next`), TypeScript (`tsc --noEmit`)
- **Hosting Target**: Vercel

---

## Project Structure

```text
├── public/
│   ├── assets/             # Project screenshots, certificates, avatars, logos
│   ├── fonts/              # Self-hosted Onest & IBM Plex Sans Arabic (.woff2)
│   └── manifest.webmanifest
├── src/
│   ├── app/
│   │   ├── (en)/           # English routes (/, /about, /career, /projects, etc.)
│   │   ├── ar/             # Arabic RTL routes (/ar, /ar/about, /ar/career, etc.)
│   │   ├── api/
│   │   │   ├── contact/    # POST /api/contact (FormSubmit relay + dev fallback)
│   │   │   └── md/         # GET /api/md?path=... (Markdown page summaries)
│   │   ├── robots.ts       # Dynamic robots.txt
│   │   └── sitemap.ts      # Dynamic sitemap.xml with en/ar hreflang alternates
│   ├── components/         # Page views, interactive UI, layout shell, cursor
│   ├── data/               # Typed bilingual content & SEO metadata
│   ├── hooks/              # Theme management hook
│   ├── lib/                # Metadata & site URL helpers
│   └── types/              # Shared TypeScript interfaces
├── .env.example
├── next.config.ts
├── vercel.json
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** 20+
- **npm** (or pnpm/yarn)

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables (Optional)

Copy `.env.example` to `.env.local` if you want to customize the canonical URL or contact email:

```bash
cp .env.example .env.local
```

| Variable | Description | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL for metadata, `sitemap.xml`, and `robots.txt` | Auto-resolved from `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`, or `https://ashrafkhan.live` |
| `TARGET_CONTACT_EMAIL` | Destination email used by `/api/contact` FormSubmit relay | `ashrafkhan.connect@gmail.com` |

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Verify Checks & Production Build

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

---

## Deploying to Vercel

This repository is pre-configured for **Vercel** (`vercel.json`, dynamic `SITE_URL` resolution, serverless-safe `/api/contact`, and security headers in `next.config.ts`).

### Option A: Deploy via Vercel Dashboard (Recommended)

1. Push this repository to **GitHub**, **GitLab**, or **Bitbucket**.
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. Keep the default **Next.js** framework preset (`npm run build`).
4. *(Optional)* Add `NEXT_PUBLIC_SITE_URL` and `TARGET_CONTACT_EMAIL` under **Project Settings → Environment Variables**.
5. Click **Deploy**.

### Option B: Deploy via Vercel CLI

```bash
npm i -g vercel
vercel
vercel --prod
```

> **Contact Form Activation Note:** On your first form submission from the deployed domain, FormSubmit sends a one-time activation email to `TARGET_CONTACT_EMAIL`. Click **Activate Form** in that email so future submissions deliver directly to your inbox.
