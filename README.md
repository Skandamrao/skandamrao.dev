# Skanda M Rao — Personal Portfolio

A modern, restrained **Swiss-editorial personal portfolio** built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

Designed to highlight **AI & Machine Learning**, **Business Intelligence & Data Analytics**, **Full-Stack Software Development**, and **Student Leadership** without template clutter—featuring an interactive vector-node animated background, noticeable route & section transitions, an auto-scrolling achievements gallery, a 3D flip digital business card with QR/vCard/Google Wallet support, a `Ctrl+K` command palette, dedicated project case-study pages, and full dark/light mode support.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Official Color Palette](#official-color-palette)
- [Features Overview](#features-overview)
- [Project Structure](#project-structure)
- [Local Development & Scripts](#local-development--scripts)
- [API Routes](#api-routes)
- [Customization Guide](#customization-guide)
- [Environment Variables](#environment-variables)
- [Connecting Resend (Contact Form Email)](#connecting-resend-contact-form-email)
- [Enabling One-Tap Google Wallet Pass](#enabling-one-tap-google-wallet-pass)
- [SEO, Metadata & Print Mode](#seo-metadata--print-mode)
- [Publishing to GitHub](#publishing-to-github)
- [Deploying to Vercel](#deploying-to-vercel)
- [Current Status & Pre-Launch Checklist](#current-status--pre-launch-checklist)

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js `16.5.3` (App Router, Turbopack, Cache Components) |
| Language | TypeScript `5` (strict mode) |
| UI Library | React `19.3.1` |
| Styling | Tailwind CSS `4.3.3` + custom CSS theme tokens |
| Animations | Framer Motion `15` + native Canvas / `requestAnimationFrame` |
| Icons | Lucide React + custom SVG social & ABB wordmark icons |
| Validation | Zod `4` (shared client + server schema) |
| Email Service | Resend (server-side API with graceful `mailto:` fallback) |
| QR Code | `qrcode` (offline client-side data URL generation) |
| Wallet Pass | Node.js built-in `node:crypto` RS256 JWT signer (zero extra SDK) |
| Analytics | `@vercel/analytics` (privacy-friendly, cookie-free) |
| Hosting | Vercel-compatible |

---

## Official Color Palette

These are the locked, authoritative color tokens defined in `src/app/globals.css`. **Always use these exact codes across the entire project**—do not introduce competing purple/cyan neon gradients or off-brand colors.

### Dark Mode (Default — `[data-theme="dark"]`)

| Token | Value | Usage |
| --- | --- | --- |
| `--bg` | `#0A0A0C` | Main obsidian page background |
| `--surface` | `#111114` | Primary card, panel, and container surface |
| `--surface-2` | `#18181C` | Elevated/hover surface, chips, and inputs |
| `--text` | `#F4F4F5` | Primary chalk text & headings |
| `--muted` | `#A1A1AA` | Secondary text, labels, and metadata |
| `--accent` | `#E4E4E7` | Primary monochrome accent |
| `--accent-soft` | `rgba(255, 255, 255, 0.06)` | Subtle monochrome tint |
| `--accent-2` | `#60A5FA` | Restrained cobalt accent (links, active cues, canvas highlights) |
| `--accent-2-soft` | `rgba(96, 165, 250, 0.1)` | Subtle cobalt wash |
| `--border` | `rgba(255, 255, 255, 0.09)` | Hairline structural borders & section dividers |
| `--border-strong` | `rgba(255, 255, 255, 0.18)` | Active/hover borders & interactive outlines |
| `--nav-bg` | `rgba(10, 10, 12, 0.86)` | Translucent blurred sticky navbar backdrop |
| `--cta-bg` | `#F4F4F5` | Primary button fill |
| `--cta-text` | `#09090B` | Primary button label |

### Light Mode (`[data-theme="light"]`)

| Token | Value | Usage |
| --- | --- | --- |
| `--bg` | `#FAFAFA` | Main gallery-paper page background |
| `--surface` | `#FFFFFF` | Primary card, panel, and container surface |
| `--surface-2` | `#F4F4F5` | Elevated/hover surface, chips, and inputs |
| `--text` | `#09090B` | Primary ink text & headings |
| `--muted` | `#52525B` | Secondary text, labels, and metadata |
| `--accent` | `#18181B` | Primary monochrome accent |
| `--accent-soft` | `rgba(0, 0, 0, 0.05)` | Subtle monochrome tint |
| `--accent-2` | `#2563EB` | Restrained cobalt accent (links, active cues, canvas highlights) |
| `--accent-2-soft` | `rgba(37, 99, 235, 0.08)` | Subtle cobalt wash |
| `--border` | `rgba(9, 9, 11, 0.09)` | Hairline structural borders & section dividers |
| `--border-strong` | `rgba(9, 9, 11, 0.18)` | Active/hover borders & interactive outlines |
| `--nav-bg` | `rgba(250, 250, 250, 0.88)` | Translucent blurred sticky navbar backdrop |
| `--cta-bg` | `#09090B` | Primary button fill |
| `--cta-text` | `#FAFAFA` | Primary button label |

### Dedicated Brand & Semantic Colors

| Purpose | Value | Where Used |
| --- | --- | --- |
| ABB Corporate Wordmark | `#FF000F` | `AbbLogo.tsx` (Hero card, Experience row, Digital Business Card) |
| Digital Business Card Matte Base | `#0C0C0F` / `#101014` | `BusinessCard.tsx` front & back surfaces |
| Blueprint Artwork Base | `#0F0F12` | `ProjectArtwork.tsx` technical diagram backdrops |
| Active / Success Indicator | Emerald (`emerald-400` / `emerald-500`) | ABB `Present` / `Current` dot, form success, copy confirmations |
| Validation Error | Rose (`rose-500`) | Form error messages |

> Always reference CSS variables (`var(--bg)`, `var(--surface)`, `var(--accent-2)`, etc.) in components instead of hardcoding colors so dark and light modes remain perfectly synchronized.

---

## Features Overview

### Visual System & Motion
- **Monochrome + Cobalt Theme**: Obsidian dark mode (`#0A0A0C`) and gallery-paper light mode (`#FAFAFA`) with a restrained cobalt accent (`#60A5FA` / `#2563EB`), persisted in `localStorage` (`smr-theme`) with an inline anti-FOUC initialization script.
- **Interactive Animated Background** (`AmbientBackground.tsx`): Full-viewport `<canvas>` vector-node constellation with smooth trigonometric drift, proximity hairlines, pointer-reactive cobalt illumination, masked `64px` architectural grid, and a slow horizon light sweep. Adapts automatically to dark/light themes, pauses when the tab is hidden, hides on print, and respects `prefers-reduced-motion`.
- **Route & Section Transitions**:
  - `src/app/template.tsx`: Architectural curtain wipe with the `SKMR` wordmark, leading cobalt accent line, and upward content lift on every page navigation (e.g. `/` ↔ `/projects/[slug]`).
  - `SectionTransition.tsx`: Crisp translucent horizontal sweep veil with section index callout (e.g. `03 / Selected Work`, `07 / Gallery`) whenever jumping to a section via Navbar, Hero, Footer, or `Ctrl+K`.
- **Accessibility & Performance**: Semantic HTML, skip-to-content link, visible focus rings, keyboard navigation (`Escape`, `←/→`, `Ctrl+K`), `MotionConfig reducedMotion="user"`, dynamic copyright year (`useSyncExternalStore`), and print-friendly `@media print` styling.

### Sections & Interactive Modules
- **Navbar (`Navbar.tsx`)**: Sticky minimalist header with the theme-adaptive `SKMR` logo mark (`BrandLogo.tsx`), hairline underline active-section tracker (`IntersectionObserver`), `⌘K` Command Palette trigger, Resume request CTA, Theme toggle, and responsive mobile drawer.
- **Command Palette (`CommandPalette.tsx`)**: Trigger with `Ctrl+K` / `⌘K` (or navbar button) to jump to sections, open any of the 11 project case studies, toggle dark/light mode, copy email, download resume, or open GitHub/LinkedIn.
- **Hero (`Hero.tsx`)**: Editorial introduction, **live Mysuru local time (IST)** (`LocalTime.tsx`), action CTAs, social links, studio portrait (`public/images/profile.jpg`), and structured metadata ledger featuring the **ABB** wordmark logo (`AbbLogo.tsx`).
- **Now Strip (`NowSection.tsx`)**: Compact 3-column status block (*Working*, *Building*, *Exploring*).
- **01 / About (`About.tsx`)**: Background summary, core focus areas, education (**B.E. CSE – AI & ML, Maharaja Institute of Technology Mysore, 2023–2027**), and perspective.
- **02 / Capabilities (`Skills.tsx`)**: Hairline-divided `01–04` skills matrix covering *Programming, Web & Backend*, *AI, ML & Agentic Systems*, *BI, Data Analytics & Cloud Tools*, and *Design & Leadership Skills* (no fabricated percentage bars).
- **03 / Selected Work (`Projects.tsx`, `ProjectCard.tsx`, `ProjectDetails.tsx`, `/projects/[slug]`)**:
  - 11 projects led by 4 flagship 2026 builds (**Pragna Vistara**, **Cart Engine AI**, **Vibe-to-Code Logic Visualizer**, **NammaMysuru.ai**), plus earlier AI/ML, Flutter, and conceptual entries.
  - Category filter tabs + live keyword/stack search + result counter + reset button.
  - Bespoke monochrome blueprint SVG artwork (`ProjectArtwork.tsx`).
  - Dual exploration: **Quick View** modal *and* **11 statically generated case-study pages** (`/projects/[slug]`) with prev/next navigation and shareable SEO metadata.
- **04 / Experience (`Experience.tsx`)**: Tabular hairline-separated ledger covering all 5 internships (*ABB*, *Skillbit Technologies*, *Snestron Systems Pvt. Ltd.*, *Prodigy InfoTech*, *RunShaw Technologies Pvt. Ltd.*) with a live green indicator and **ABB** wordmark on the current role (`Nov 2026 – Present`).
- **05 / Leadership & Speaking (`Activities.tsx`, `EditorialShowcase.tsx`)**: Highlights **InnovateX**, **COSMIC Vol. 1 (Jan 2025) & COSMIC 4.0 (Jun 2026)** (*Editorial Board Member*, with original unmodified magazine covers + interactive evidence modal showcasing Editorial Board pages, poem, essays, photography & CARTENGINE feature), **Mandya University AI Tools Workshop**, **ARGHYA 1.0 & 2.0**, **Git/GitHub & Vercel workshops**, and **Open Source Connect India 2025**.
- **06 / Recognition & Credentials (`Certifications.tsx`)**: Achievements ledger (*1st Prize Innovotsava 2026* → linked to `/projects/pragna-vistara`, *3rd Place AUTOWN'25 BITS Pilani Hyderabad* → linked to `/projects/cart-engine-ai`, *Runner-Up SPARKVERSE+ 2026*, *Letter of Appreciation*, *7th Place ML Quiz*) + 5 certifications (*3 Anthropic*, *Deloitte Forage*, *AI for Techies*).
- **07 / Moments & Archive (`GallerySection.tsx`)**: 35 curated, WebP-optimized photos (`public/gallery/*.webp`, ~3.58 MB total, down from 7.47 MB JPEG).
  - Large, high-contrast auto-scrolling horizontal gallery (`300px–440px` cards, `aspect-[16/10]`, full-color images).
  - Manual **← / → arrow controls** (both floating side buttons and header buttons), natural trackpad/touch swipe, hover pause, **Play / Pause** button, **Strip ↔ Grid** toggle (with real photos), and a crossfading full-screen **Lightbox** (`←`, `→`, `Esc`).
  - Automatically scans `public/gallery/` so you can drop photos in with zero code changes. Shows bespoke `FIG. 01–06` milestone archive prints until real photos are added.
- **08 / Resume (`Resume.tsx`)**: Privacy-first **Available on request** panel with a pre-filled **Request via Gmail** button, default mail app fallback, and one-click email copy (no public PDF download exposed).
- **Perspectives (`QuotesCarousel.tsx`)**: Auto-scrolling life-lessons quote band featuring 6 curated quotes (*Dr. A. P. J. Abdul Kalam*, *Swami Vivekananda*, *Nelson Mandela*, *Marie Curie*, *Albert Einstein*, *Confucius*) with pause-on-hover and manual navigation.
- **Digital Business Card (`BusinessCard.tsx`)**:
  - Tactile 3D-flip matte-obsidian card (`1.62:1` ratio) with micro-dot texture, beveled inner letterpress frame, mouse-tilt sheen, `No. 001 / 2026` index, **ABB** mark, verified honor chips, and contact rails.
  - Back side features a real offline-generated **scannable vCard QR code** framed with precision corner brackets.
  - Includes **Add to Google Wallet** (`/api/wallet`), **Save Contact (`.vcf`)** (`/api/vcard`), **Flip for QR code**, and **Copy card link** (`#business-card`).
- **09 / Contact (`Contact.tsx`)**: Metadata ledger with one-click **Copy Email** button, phone, location, GitHub, LinkedIn, plus a validated contact form with honeypot spam protection, rate limiting, Resend integration, and honest `mailto:` fallback.

---

## Project Structure

```text
Skanda Portfolio/
├── public/
│   ├── images/
│   │   └── profile.jpg                # Your studio portrait (active)
│   ├── gallery/                       # Drop achievement/event photos here (auto-detected)
│   ├── projects/                      # Optional project UI screenshots
│   ├── certificates/                  # Optional certificate PDFs / images
│   ├── resume/                        # Optional alternate resume archive
│   ├── favicon/                       # Optional extra favicons
│   └── Skanda_M_Rao_Resume.pdf        # Active resume PDF (auto-detected)
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── contact/route.ts       # Zod-validated Resend endpoint (+ 503 mailto fallback)
│   │   │   ├── vcard/route.ts         # Instant vCard 3.0 download (Skanda_M_Rao.vcf)
│   │   │   └── wallet/route.ts        # RS256-signed Google Wallet Generic Pass JWT endpoint
│   │   ├── projects/
│   │   │   └── [slug]/page.tsx        # 11 static case-study pages
│   │   ├── globals.css                # Theme tokens, grid/gallery/print styles
│   │   ├── icon.svg                   # Custom SKMR mark favicon
│   │   ├── layout.tsx                 # Metadata, JSON-LD, anti-FOUC script, Analytics
│   │   ├── not-found.tsx              # Custom 404 page
│   │   ├── opengraph-image.tsx        # Auto-generated 1200×630 social preview card
│   │   ├── page.tsx                   # Main single-page portfolio entry
│   │   ├── robots.ts                  # Robots.txt generator
│   │   ├── sitemap.ts                 # Dynamic sitemap including /projects/[slug]
│   │   └── template.tsx               # Route transition curtain & hairline wipe
│   │
│   ├── components/
│   │   ├── AbbLogo.tsx                # Geometric ABB wordmark SVG
│   │   ├── About.tsx
│   │   ├── Activities.tsx
│   │   ├── BrandLogo.tsx              # Theme-adaptive SKMR mark & wordmark
│   │   ├── EditorialShowcase.tsx      # COSMIC Vol. 1 & 4.0 covers + evidence modal
│   │   ├── AmbientBackground.tsx      # Interactive canvas constellation + grid sweep
│   │   ├── BackToTop.tsx
│   │   ├── BusinessCard.tsx           # 3D flip card + QR + vCard + Google Wallet
│   │   ├── Certifications.tsx         # Achievements ledger + certifications grid
│   │   ├── CommandPalette.tsx         # Ctrl+K / ⌘K launcher
│   │   ├── Contact.tsx
│   │   ├── Experience.tsx
│   │   ├── Footer.tsx
│   │   ├── GallerySection.tsx         # Auto-scrolling gallery + arrows + lightbox
│   │   ├── Hero.tsx
│   │   ├── LocalTime.tsx              # Live Mysuru (IST) clock
│   │   ├── Navbar.tsx
│   │   ├── NowSection.tsx
│   │   ├── ProjectArtwork.tsx         # Monochrome blueprint SVG schematics
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectDetails.tsx         # Quick View modal
│   │   ├── Projects.tsx               # Filterable/searchable showcase + modals
│   │   ├── Providers.tsx              # MotionConfig + SectionTransition
│   │   ├── QuotesCarousel.tsx         # Auto-scrolling inspiring quotes
│   │   ├── Resume.tsx
│   │   ├── ScrollProgress.tsx
│   │   ├── SectionHeading.tsx
│   │   ├── SectionTransition.tsx      # Section jump veil + index badge
│   │   ├── Skills.tsx
│   │   ├── SocialIcons.tsx            # GitHub, LinkedIn, Instagram SVG icons
│   │   └── ThemeToggle.tsx
│   │
│   ├── data/
│   │   └── portfolio.ts               # Centralized content configuration
│   │
│   ├── lib/
│   │   ├── assets.ts                  # Server-side public file existence checker
│   │   ├── gallery.ts                 # Auto-discovers files in /public/gallery/
│   │   ├── validation.ts              # Zod schema, HTML escaping, mailto & placeholder helpers
│   │   └── vcard.ts                   # Shared vCard 3.0 builder
│   │
│   └── types/
│       └── portfolio.ts               # TypeScript interfaces for all content
│
├── .env.example                       # Environment variable template
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## Local Development & Scripts

### Prerequisites
- Node.js `>= 20` (tested on Node `25.5.0`)
- npm `>= 10`

### Setup
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local development server with hot reload |
| `npm run build` | Compile & statically prerender the production build (23 routes) |
| `npm run start` | Run the compiled production server locally |
| `npm run lint` | Run ESLint checks across the codebase |
| `npx tsc --noEmit` | Run strict TypeScript type checking |

---

## API Routes

| Route | Method | Behavior |
| --- | --- | --- |
| `/api/contact` | `POST` | Validates payload with Zod, checks honeypot field (`website`) & IP rate limit (5 req / 10 min), escapes HTML, sends via Resend. Returns `503` (`configured: false`) if env vars are missing so the UI shows a working `mailto:` fallback. |
| `/api/vcard` | `GET` | Serves `Skanda_M_Rao.vcf` (`text/vcard; charset=utf-8`) built from `src/data/portfolio.ts`. Works immediately with no API keys. |
| `/api/wallet` | `GET` | Signs an official RS256 Google Wallet Generic Pass JWT (`https://pay.google.com/gp/v/save/<jwt>`) using `node:crypto`. Returns `503` (`configured: false`) until Google Wallet env vars are added. |

---

## Customization Guide

Nearly all content is centralized in **`src/data/portfolio.ts`**.

### 1. Update Personal Info & Social Links
Edit `hero`, `about`, `socials` (`email`, `phone`, `github`, `linkedin`, `instagram`, `siteUrl`), and `location` in `src/data/portfolio.ts`.

### 2. Replace Profile Photo
Replace `public/images/profile.jpg` (or save another filename and update `hero.profileImage` in `src/data/portfolio.ts`).

### 3. Update Resume PDF
Replace `public/Skanda_M_Rao_Resume.pdf` and rebuild (`npm run build`). Download, Open, and inline PDF Preview controls automatically detect it.

### 4. Add Photos to the Achievements Gallery
1. Drop any `.jpg`, `.jpeg`, `.png`, `.webp`, or `.avif` photos into **`public/gallery/`**.
2. Rebuild (`npm run build`)—the gallery automatically detects them, titles them from their filenames, and switches from archive cards to your real full-color photos with lightbox & grid view.
3. *(Optional)* Add matching entries in `portfolioConfig.gallery` inside `src/data/portfolio.ts` to customize titles, captions, tags, or dates:
   ```ts
   gallery: [
     {
       src: "/gallery/innovotsava-2026.jpg",
       title: "Innovotsava 2026",
       caption: "1st Prize for Pragna Vistara — Maharaja Institute of Technology Mysore",
       tag: "Award",
       date: "2026",
     },
   ],
   ```

### 5. Add Individual Project Links & Screenshots
In `src/data/portfolio.ts`, update any project entry:
- Set `githubUrl` and/or `liveDemoUrl` to enable repository/demo buttons on cards, Quick View modals, and `/projects/[slug]` case studies.
- Add images under `public/projects/` and list them in `screenshots: [{ src: "/projects/...", alt: "..." }]`.

### 6. Add Certificate Files (PDF / Image)
Save files under `public/certificates/` and add `fileUrl: "/certificates/your-file.pdf"` on the matching item inside `certifications` in `src/data/portfolio.ts` to show **View** and **Download** buttons.

### 7. Official ABB Logo File *(Optional)*
If you prefer ABB's official media-kit SVG file (with the horizontal crossbar cutout), save it to `public/images/abb-logo.svg` and update `src/components/AbbLogo.tsx` to render `<img src="/images/abb-logo.svg" alt="ABB" className={className} />`.

---

## Environment Variables

Copy `.env.example` to `.env.local` for local testing (never commit `.env.local`):

```bash
cp .env.example .env.local
```

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical deployed URL (e.g. `https://skandamrao.vercel.app`) for SEO, sitemap, OG image, and Wallet origin |
| `RESEND_API_KEY` | Optional | Resend API key for server-side contact form email delivery |
| `CONTACT_TO_EMAIL` | Optional | Inbox that receives contact form submissions |
| `CONTACT_FROM_EMAIL` | Optional | Verified sender address (defaults to `Portfolio Contact <onboarding@resend.dev>`) |
| `GOOGLE_WALLET_ISSUER_ID` | Optional | Numeric Issuer ID from Google Pay & Wallet Console |
| `GOOGLE_WALLET_CLIENT_EMAIL` | Optional | Google Cloud Service Account email with Wallet Developer access |
| `GOOGLE_WALLET_PRIVATE_KEY` | Optional | Service Account PEM private key (`\n` escaped inside quotes) |

---

## Connecting Resend (Contact Form Email)

1. Create a free account at [resend.com](https://resend.com) and create an API key.
2. Add to `.env.local` (and Vercel Environment Variables):
   ```env
   RESEND_API_KEY=re_xxxxxxxxx
   CONTACT_TO_EMAIL=skandamrao2000@gmail.com
   CONTACT_FROM_EMAIL=Portfolio <onboarding@resend.dev>
   ```
3. Until configured, `/api/contact` returns HTTP `503` and the UI displays an honest fallback with a pre-filled `mailto:skandamrao2000@gmail.com` button.

---

## Enabling One-Tap Google Wallet Pass

1. Create a free **Issuer ID** at the [Google Pay & Wallet Console](https://pay.google.com/business/console).
2. Enable the **Google Wallet API** in Google Cloud Console.
3. Create a **Service Account**, generate a JSON key, and invite the service account email as a **Developer** in the Wallet Console.
4. Set these variables in `.env.local` and Vercel Project Settings:
   ```env
   GOOGLE_WALLET_ISSUER_ID=3388000000000000000
   GOOGLE_WALLET_CLIENT_EMAIL=wallet-bot@your-project.iam.gserviceaccount.com
   GOOGLE_WALLET_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
   ```
5. Until configured, `/api/wallet` returns HTTP `503` while the card's **QR code** and **Save Contact (`.vcf`)** work immediately on every device.

---

## SEO, Metadata & Print Mode

- **Open Graph Preview**: Auto-generated `1200×630` card served at `/opengraph-image`.
- **Structured Data**: Person JSON-LD schema inside `src/app/layout.tsx` referencing verified GitHub & LinkedIn URLs and Maharaja Institute of Technology Mysore affiliation.
- **Sitemap & Robots**: `/sitemap.xml` includes `/` plus all 11 `/projects/[slug]` routes; `/robots.txt` disallows `/api/`.
- **Print Mode**: Pressing `Ctrl+P` / `Cmd+P` hides the navbar, animated canvas, interactive buttons, and forms, outputting a clean single-color summary sheet.

---

## Publishing to GitHub

```bash
git status
git add .
git commit -m "Complete personal portfolio for Skanda M Rao"
git branch -M main
git remote add origin https://github.com/Skandamrao/skanda-portfolio.git
git push -u origin main
```

`.env.local` is already ignored via `.gitignore`—never commit API keys or private keys.

---

## Deploying to Vercel

1. Push the repository to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Under **Project Settings → Environment Variables**, add `NEXT_PUBLIC_SITE_URL` (plus optional Resend and Google Wallet variables).
4. Click **Deploy**—Vercel automatically builds all 23 routes and activates `@vercel/analytics`.

---

## Current Status & Pre-Launch Checklist

| Item | Status |
| --- | --- |
| Full design system, dark/light themes & anti-FOUC | Done |
| Animated interactive background & route/section transitions | Done |
| Personal details, email (`skandamrao2000@gmail.com`), phone & education (`2023–2027`) | Done |
| GitHub (`github.com/Skandamrao`) & LinkedIn (`linkedin.com/in/skandamrao`) | Done |
| Studio portrait (`public/images/profile.jpg`) | Done |
| Resume PDF (`public/Skanda_M_Rao_Resume.pdf`) | Intentionally removed for privacy (available on request via email) |
| 5 Internships (with ABB logo & active indicator) | Done |
| 11 Projects + 11 static `/projects/[slug]` case studies | Done |
| Leadership, 5 Achievements, 5 Certifications & 6 auto-scrolling quotes | Done |
| Interactive 3D Business Card + QR + `/api/vcard` | Done |
| Auto-scrolling Gallery (`public/gallery/`) + arrows + Lightbox | Ready (drop photos in) |
| Command Palette (`Ctrl+K`), IST Clock, OG Image, Sitemap & Print CSS | Done |
| Individual project repo/demo URLs & screenshots | Synced for 7 GitHub repos; add screenshots if desired |
| **Pragna Vistara** — GitHub repo URL, live demo & README sync | **Pending (to be added later)** |
| **Family Expense Agent** (`Improved_Family_Expense_Agent`) — README details (if public) | Optional |
| Certificate PDFs/images under `public/certificates/` | Optional |
| Instagram URL in `src/data/portfolio.ts` | Optional |
| Resend API keys (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`) | Optional (fallback active) |
| Google Wallet credentials (`GOOGLE_WALLET_*`) | Optional (`.vcf` & QR active) |
| Set `NEXT_PUBLIC_SITE_URL` on Vercel after deploy | Recommended |
