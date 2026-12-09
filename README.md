# Back to Ruhuna website

Home page for **Back to Ruhuna**, the alumni and community initiative of the Faculty of Science, University of Ruhuna.
Built from the approved design (outlined buttons) as one responsive page: the desktop and mobile designs are the same
components switching layout at Tailwind breakpoints (`sm` 640px, `lg` 1024px).

Designed and developed by [Codexium](https://codexium.dev).

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS 4 (design tokens live in `src/app/globals.css` under `@theme`)
- Urbanist (self-hosted via `@fontsource-variable/urbanist`) as the fallback for Century Gothic

## Getting started

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`.

## Project structure

```
src/
  app/
    layout.tsx        Header, footer, metadata, fonts
    page.tsx          Home page: assembles the sections in order
    globals.css       Tailwind import, brand tokens, utilities, reveal animation
  components/
    sections/         SiteHeader, Hero, StatsBand, Campaigns, WhyRuhuna, OurImpact,
                      Scholarships, Community, JoinUs, NewsletterForm, SiteFooter
    ui/               Button (outlined), TextLink, Eyebrow, SectionHeading, CountUp,
                      StatFigure, Reveal, Container, EmblemPlaceholder
  lib/content.ts      All home page copy, figures and image paths
public/images/        Campus photography (compressed)
```

## Design rules carried into code

- **Buttons** are outlined (`components/ui/Button.tsx`): `maroon` on light backgrounds, `gold` for the lead action on
  dark or photo backgrounds, `white` for the second action there. Each fills with its colour on hover.
- **Colours** come only from the tokens in `globals.css` (maroon, gold, warm neutrals). Gold is never used as text on white.
- **Motion** is restrained: count-up stats, fade-in reveals, slow image zoom on hover, header compaction on scroll.
  All of it switches off under `prefers-reduced-motion`. No floating bubbles or particles.
- **Mobile** is designed, not stacked: programme cards become a swipe rail, stats go 2 x 2, the timeline
  turns vertical, and the menu becomes a full-screen maroon overlay.

## Before launch: placeholders to replace

| What | Where |
|---|---|
| A vector (SVG) copy of the logo, if the client has one | `public/images/logo-emblem.png`, `src/app/icon.png` |
| Century Gothic web font files (if licensed) | `public/fonts/` and the commented `@font-face` rules in `globals.css` |
| Figures shown as "—" (members, contributions, impact, programme finances) | `lib/content.ts` or the API |
| Timeline `upcoming` flags, once each milestone happens | `lib/content.ts` |
| Member profiles (consented only) | `lib/members.ts` |
| Social media URLs | `components/sections/SiteFooter.tsx` |
| Newsletter submission | `components/sections/NewsletterForm.tsx` (`handleSubmit` TODO) |
| Online contributions (buttons currently open Contact) | `donateUrl` per programme |

## Photo rights

The aerial on the "Laboratory Equipment Fund" card (`coast-aerial-wide.jpg`) is from Wikimedia Commons. The other photos
come from University of Ruhuna websites and other sites: confirm permission with the University before launch, and
replace `campus-across-water.jpg` and `coastal-aerial.jpg` if their original owners do not agree.
