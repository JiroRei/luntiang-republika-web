Next.js 16 breaks from your training data. Read `docs/nextjs.md` before writing code.

## Product overview

Marketing homepage for **Luntiang Republika** ("Sustainable Agricultural Solutions"), a sustainable farm run by LR Agriventures Corporation in Alfonso, Cavite. It is a single-page showcase (`/`), not a store: no cart, no prices, no checkout. It is for local households and visitors. Its job is to send each visitor to the right ordering channel:

- **Weekly crops** (Fresh Vegetables, Fresh Fruits, Eggs, Meat) go to the view-only weekly price page `site.links.prices`. Existing sukis order from their personal link. New customers use "Become a suki", a messaging button.
- **Pantry, microgreens, and wellness and farm care** are ordered by message ("Message us to order"). These must never link to the price page.
- **Farm tourism and stays** are booked by message ("Message us to book").

Only the navbar, the weekly crops section, "How ordering works", and the footer may link to the price page.

Key files:

- `lib/site.ts`: business facts and links. `messageUrl` drives every messaging button. While it is `null`, they render as inert buttons.
- `lib/products.ts`: the product catalog, mirroring `public/PRODUCTS/<Category>/<Product>.avif`. File names keep their typos, so fix spelling only in `NAME_FIXES`. Never rename the files.
- `lib/farm.ts` + `public/FARM/README.md`: farm and accommodation photo slots. A slot shows the file if it exists and a labeled placeholder if not.
- The logo `public/logo/luntiang-logo.avif` has a white background, so it only appears on white surfaces (navbar, footer). Don't use `banner-logo.avif` as a page graphic.

Do not invent business facts such as activities, amenities, rates, schedules, or certifications. Use only what is in `lib/site.ts`.

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript strict · Tailwind CSS v4 · Motion · Lenis · lucide-react

## Rules

- Package manager is pnpm. Only `pnpm-lock.yaml` is committed. Never add npm, yarn, or bun lockfiles.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
