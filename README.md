# Guiding Strides

A premium, family-centered website for **Guiding Strides LLC**, an ABA therapy clinic supporting children with autism. Built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

The design preserves the clinic's soft sage / mint / teal identity while modernizing the execution into an emotionally warm, calming, premium healthcare experience.

## Tech stack

- Next.js 15 (App Router)
- React 18
- TypeScript
- Tailwind CSS 3
- Framer Motion 11
- Inter (sans) + Fraunces (display) via `next/font`

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — production build
- `npm run start` — start the production server
- `npm run lint` — run ESLint

## Project structure

```
src/
  app/                # App Router pages (home, about, services, etc.)
  components/         # Shared and section components
  components/home/    # Homepage-specific sections
  lib/                # Content data and helpers
public/images/logo.png
```

## Pages

- `/` — Home (premium hero, services, trust, process, early intervention, insurance, testimonials, team, FAQ, CTA)
- `/about`
- `/services`
- `/early-intervention`
- `/insurance`
- `/resources`
- `/team`
- `/faq`
- `/contact`
- `/testimonials`
- `/intake-process`
- `/careers`

## Accessibility & motion

- Skip-to-content link, focus-visible rings, semantic HTML.
- All motion respects `prefers-reduced-motion`.
- Color contrast tuned for AA-level readability.
- Keyboard-accessible navigation, accordions, and forms.

## Customization

- Brand tokens live in [`tailwind.config.ts`](tailwind.config.ts) and [`src/app/globals.css`](src/app/globals.css).
- Site copy and content lives in [`src/lib/site.ts`](src/lib/site.ts) and [`src/lib/content.ts`](src/lib/content.ts).
- Replace the logo in [`public/images/logo.png`](public/images/logo.png) to update branding throughout.

## Notes

- The contact form is a demo (simulated submission). Wire it to a real backend (Resend, Formspree, Vercel serverless function, etc.) before launch.
- Phone, email, and hours are placeholders in [`src/lib/site.ts`](src/lib/site.ts) — replace with real values.
