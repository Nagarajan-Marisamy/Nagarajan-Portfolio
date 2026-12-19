# Nagarajan M — Campus Placement Portfolio

A fast, accessible, responsive portfolio built with **React + Vite + TypeScript + Tailwind CSS + Framer Motion**, featuring a lazy-loaded, low-poly **React Three Fiber + drei** hero shield scene with automatic fallbacks for mobile, low-end devices, and `prefers-reduced-motion`.

## Quick Start

```bash
cd site
npm install
npm run dev
```

Open `http://localhost:5173`.

## Production Build & Preview

```bash
npm run build
npm run preview
```

Build output goes to `dist/`.

## Where to Edit Content

- **All portfolio content** (bio, education, experience, leadership, skills, 4 projects, 21 certificates, contact links): `src/data/portfolio.ts`
- **Resume PDF download**: replace `public/resume.pdf` with your updated resume
- **Profile photo, project screenshots & certificates**: `public/images/`
- **Nexavanta SVG logos & favicons**: `public/brand/` and `public/favicon.*`
- **Theme palette & print styles**: `src/index.css`

## Routes

- `/` — Main portfolio (Hero, About, Skills, 4 Projects, Experience, Leadership, Top 6 Certificates, Contact)
- `/certificates` — All 21 certificates with category filter chips and full-size click-to-zoom preview
- `/resume` — Print-friendly resume page (`Print` button uses `@media print`) and PDF download
- `*` — Clean 404 page

## Deploy on Vercel (Free Tier)

1. Push the `site/` folder (or repo with **Root Directory** set to `site`) to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Framework preset: **Vite** · Build command: `npm run build` · Output directory: `dist`.
4. `vercel.json` is already configured for SPA route rewrites (`/certificates`, `/resume`) and long-term asset caching.

## Performance & Accessibility Highlights

- Self-hosted Latin subset `woff2` fonts (`Inter`, `JetBrains Mono`) with `font-display: swap`
- All photos, screenshots, and 21 certificate thumbnails converted to optimized WebP (`420px` thumbs, lazy-loaded; full-res opened only on click)
- Hero 3D scene (`HeroScene3D` + `three-vendor`) is **100% lazy** (not modulepreloaded), uses primitives only, `<= 220` particles, `dpr={[1, 1.5]}`, no shadows/postprocessing/HDR, and pauses off-screen via `IntersectionObserver`
- Automatic static SVG fallback on mobile (`< 768px`), `hardwareConcurrency <= 4`, `deviceMemory <= 4`, `prefers-reduced-motion`, or WebGL errors
- Certificate cards are strictly flat (zero tilt/3D effects)
- Phone number and home address are intentionally omitted from the website UI

## Current TODOs

- **Direct contact form endpoint:** Create a free [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com) form and paste its URL into `portfolio.contact.formEndpoint` in `src/data/portfolio.ts` so messages submit directly without opening `mailto:`.
- **Deployed URL for SEO:** Replace `https://YOUR-DOMAIN.vercel.app` in `public/sitemap.xml`, uncomment the `Sitemap:` line in `public/robots.txt`, and update `og:image` / `twitter:image` in `index.html` to your live HTTPS URL.
- **IoT Wearable live URL:** Add the deployed Vercel URL to `portfolio.projects[2].liveUrl` in `src/data/portfolio.ts` if you want a live demo link alongside the GitHub repo.
- **Nexavanta website consistency:** `nexavanta.me` currently lists only Nitheesh P in its public metadata; consider updating `nexavanta.me` to list Nagarajan M as Co-Founder so recruiters clicking through see matching details.
- **MongoDB certificate name:** `cert-17` (`MongoDB Basics for Students`) prints `Nagarajan N/A` — request a re-issue with `Nagarajan M` on Credly/MongoDB University if possible.
- **Salzer internship date consistency:** `resume.pdf` lists `May 2025 – Jun 2025`, while `Linkedin.pdf` lists `May 2025 (1 month)`. Consider aligning both.
- **ArchiveGuard screenshot path:** `archiveguard-1.webp` displays a local `C:\Users\nagam\Downloads\...` path; recapturing it with a clean `sample_archive.zip` path looks cleaner.
