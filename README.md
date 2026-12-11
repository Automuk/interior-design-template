# ATELIER / FORM — Residential Interior Architecture

An editorial residential interior architecture portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **GSAP**, and **Lenis**.

> **Placeholder Identity Notice:** `ATELIER / FORM` and the portfolio entries in `content/projects.ts` are sample placeholder content ready to be replaced with verified studio branding, contact details, and photography before launch.

## Tech Stack

- **Framework:** Next.js `16.5.1` (Turbopack, `cacheComponents`, `partialPrefetching`) & React `19.3.1`
- **Styling:** Tailwind CSS `4.3.3` with custom design tokens in `app/globals.css` and `Cormorant Garamond` + `Manrope` via `next/font/google`
- **Motion & Smooth Scrolling:**
  - **Framer Motion (`^15.0.2`):** 4-pillar load-aware route transitions (`PageTransitionProvider` + `TransitionLink`), accordion panels, mobile navigation drawer, and select dropdowns
  - **GSAP (`^3.15.1`):** Hero parallax, `RevealText`, and `ImageReveal` scroll-triggered animations via `ScrollTrigger`
  - **Lenis (`^1.3.30`):** Smooth wheel scrolling synchronized with GSAP ticker (`SmoothScroll`)
- **Icons:** `lucide-react`

## Routes

- `/` — Editorial home page (hero pavilion, philosophy, featured projects, expandable services, process, studio statement, and contact invitation)
- `/projects` — Asymmetric residential portfolio archive
- `/projects/[slug]` — Individual project narrative, material palette, facts, gallery, and adjacent project navigation
- `/studio` — Studio philosophy, design pillars, and practice notes
- `/services` — Service disciplines, deliverables, and design process
- `/contact` — Client-validated architectural enquiry form and direct contact details
- `/_not-found` — Custom 404 page featuring an architectural elevation SVG
- `/robots.txt` & `/sitemap.xml` — Dynamic metadata routes

## Motion & Interactions

- **4-Pillar Load-Aware Page Transitions:** `TransitionLink` intercepts internal navigation clicks, prefetches the target route, and animates 4 staggered `bg-limestone` pillars upward (`y: "100%"` → `"0%"`) via `PageTransitionProvider`. The pillars remain closed until the new route mounts, fonts resolve, and eager/above-the-fold images finish loading and decoding (`img.decode()`), then continue rising off-screen (`y: "-100%"`) to reveal the loaded page.
- **Hover & Focus Affordances:** Inverted `clip-path` curtain sweeps and directional icon motion on `ActionButton` / `ActionLink`, animated hairline underlines on `.editorial-link` and `.nav-underline`, image zoom + title glide on `ProjectCard`, and accordion hover feedback in `ServicesSection`.
- **Reduced Motion:** All transition, scroll, and hover animations respect `prefers-reduced-motion: reduce`.

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Create production build |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint (`eslint-config-next`) |
| `npx tsc --noEmit` | Run TypeScript type check |

## Content & Pre-Launch Configuration

Edit the central content files before deploying:

1. **`content/site.ts`**: Update `studioName`, `siteUrl`, `contact` (`email`, `phone`, `whatsappUrl`, `regionLabel`), `socialLinks`, and `enquiryEndpoint` (leaving `enquiryEndpoint` as `null` keeps the enquiry form in its honest validation-only state).
2. **`content/projects.ts`**: Replace the sample residences with real project metadata, narratives, materials, and images under `public/images/`.

## Project Structure

```text
├── app/
│   ├── contact/page.tsx
│   ├── projects/
│   │   ├── [slug]/page.tsx
│   │   └── page.tsx
│   ├── services/page.tsx
│   ├── studio/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── contact/EnquiryForm.tsx
│   ├── home/
│   ├── layout/
│   ├── motion/
│   │   ├── ImageReveal.tsx
│   │   ├── PageTransition.tsx
│   │   ├── PageTransitionProvider.tsx
│   │   ├── RevealText.tsx
│   │   ├── SmoothScroll.tsx
│   │   └── TransitionLink.tsx
│   ├── projects/
│   └── ui/
├── content/
│   ├── projects.ts
│   └── site.ts
└── public/images/
```
