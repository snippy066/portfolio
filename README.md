# Priyanka Thakur — Portfolio

A fast, accessible, SEO-optimized personal portfolio for a Senior Java Backend
Engineer. Dark, Linear/Vercel-inspired aesthetic with an emerald accent.

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript** (strict)
- **Tailwind CSS** with design tokens as CSS variables
- **Framer Motion** for tasteful, reduced-motion-aware animation
- **Zod** validating all content at build time
- **Geist** font (self-hosted, zero layout shift) · **Lucide** icons

## Architecture

Everything the site renders comes from one typed, validated source of truth:

```
src/
├─ app/                 # routes, layout, metadata, sitemap, robots
├─ components/
│  ├─ ui/               # primitives: Button, Card, Section, Reveal, …
│  ├─ layout/           # Navbar, MobileNav, Footer, ScrollProgress
│  └─ sections/         # Hero, Metrics, About, Experience, Projects, …
├─ content/
│  ├─ schema.ts         # Zod schemas — the shape of all content
│  └─ data.ts           # ← EDIT CONTENT HERE (validated on import)
├─ hooks/               # useCountUp, useMediaQuery
├─ lib/                 # site config, seo helpers, animation variants, utils
└─ types/               # types inferred from the Zod schemas
```

**To update content, edit `src/content/data.ts` only.** Never touch JSX for
copy changes. Invalid data fails the build with a precise error path.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Command             | Purpose                          |
| ------------------- | -------------------------------- |
| `npm run dev`       | Local dev server                 |
| `npm run build`     | Production build                 |
| `npm run start`     | Serve the production build       |
| `npm run lint`      | ESLint                           |
| `npm run typecheck` | `tsc --noEmit`                   |
| `npm run format`    | Prettier write                   |

## Before deploying

1. Set your production domain in `src/lib/site.ts` (`siteConfig.url`).
2. Add `public/priyanka-thakur-resume.pdf` (see `public/README.md`).
3. Confirm GitHub / LinkedIn / email links in `src/lib/site.ts`.
4. Deploy to **Vercel** (zero-config for Next.js).

## Filling the "ready" sections

- **Certifications** → add to `certifications` in `data.ts`.
- **Testimonials** → add to `testimonials` in `data.ts`.
- **Blog** → add to `posts` in `data.ts` (wire to MDX when you want long-form).

Each section auto-appears once its array has entries.
