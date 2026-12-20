# Paper Trail — Portfolio

A tactile, editorial-style developer portfolio built with **Next.js App Router**, **React**, **TypeScript**, **Tailwind CSS**, **GSAP**, and **Motion**.

---

## Features

- **Hero Poster:** Canvas-fitted display typography, GSAP entrance and scroll-triggered animations, mouse parallax, and a draggable/keyboard-accessible 4-card project stack (`src/components/Hero.tsx`).
- **About Scrapbook:** Interactive 3D page-flip card switching between bio and personal interests (`src/components/Chapters.tsx`).
- **Draggable Skills Board:** Interactive sticker toolbox with drag constraints, layout reset, and accessible live-region notes (`src/components/Chapters.tsx`).
- **Selected Work & Case Studies:** Eight project case studies with custom SVG cover art, six resume-aligned role filters, and accessible `<dialog>` modals (`src/components/Projects.tsx`).
- **Experience & Achievements:** Broadsheet-style education and project milestones alongside pinned achievement notes (`src/components/Chapters.tsx`).
- **Postcard Contact Form:** Supports direct submission via **Web3Forms** (`NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`) or **Resend** (`POST /api/contact`), with an automatic `mailto:` draft and webmail copy fallback (`src/components/Chapters.tsx`, `src/app/api/contact/route.ts`).
- **Resume PDF Generator:** Generates `public/resume.pdf` directly from `src/data/profile.ts` and `src/data/projects.ts` using Google Chrome (`resume.mjs`).

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI & Styling:** React 19, TypeScript, Tailwind CSS v4
- **Animation:** GSAP (`ScrollTrigger`), Motion (`motion/react`)
- **Typography:** `@fontsource/anton`, `@fontsource-variable/space-grotesk`, `@fontsource-variable/caveat`, `@fontsource/ibm-plex-mono`
- **Testing & Verification:** ESLint, Playwright (`tests/contact.spec.ts`, `check.mjs`)

---

## Getting Started

**Prerequisites:** Node.js `22.17` or newer.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production application |
| `npm start` | Start the production server |
| `npm run lint` | Run ESLint across `src/` |
| `npm run check` | Run multi-viewport layout & interaction checks via Playwright + Chrome (port `3198`) and save screenshots to `screens/` |
| `npx playwright test tests/contact.spec.ts` | Run isolated, provider-mocked tests for `POST /api/contact` |
| `node --experimental-strip-types resume.mjs` | Regenerate `public/resume.pdf` using installed Google Chrome |

---

## Environment Variables

Create a `.env.local` file for local development, or configure these in your hosting provider's private environment settings.

### Option 1: Direct Email via Web3Forms (No custom domain required)

```env
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
SITE_URL=http://localhost:3000
```

### Option 2: Direct Email via Resend (Requires verified domain)

```env
RESEND_API_KEY=your_resend_api_key
CONTACT_FROM_EMAIL=contact@yourdomain.com
SITE_URL=https://yourdomain.com
```

> **Note:** Never prefix `RESEND_API_KEY` or `CONTACT_FROM_EMAIL` with `NEXT_PUBLIC_`. If neither Web3Forms nor Resend is configured, the contact form automatically falls back to **Prepare email draft** (`mailto:` + copyable text).
>
> `SITE_URL` should be set to your exact public HTTPS origin in production so `robots.txt`, `sitemap.xml`, and origin checks work accurately.

---

## Customization

- **Profile & Bio:** Edit `src/data/profile.ts` for name, role, location, availability, contact email, social links, skills, education, milestones, and achievements.
- **Projects & Filters:** Edit `src/data/projects.ts` for case studies, GitHub links, and the three-project groupings per resume filter.
- **Images & Resume:**
  - `public/portrait.webp` — grayscale transparent torn-paper cutout (`1680 × 1498`), leaving space on the upper left for tape.
  - `public/about.webp` — 3:4 portrait photo for the About scrapbook.
  - `public/resume.pdf` — public resume downloaded from the contact section (or regenerate via `resume.mjs`).
  - Mountain photo adapted from [Unsplash](https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600) under the [Unsplash License](https://unsplash.com/license).

---

## Deployment

Deploy directly on **Vercel** (import the repository as a Next.js project) or any Node.js host using:

```bash
npm ci
npm run build
npm start
```

If using `POST /api/contact` (Resend) in a multi-instance production environment, configure a shared host-level rate limit on `POST /api/contact` (the built-in limiter caps attempts at 5 per 10 minutes per server process).
