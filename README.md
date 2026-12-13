# Fashion Discovery Hub

A static, responsive fashion inspiration app built with React, TypeScript, Vite, and Tailwind CSS. The app helps visitors discover outfit ideas and opens searches on external shopping and inspiration sites; it does not sell products.

## Current build: Stage 5

- Brand settings live in `src/config/brand.ts`.
- Shopping and inspiration destinations, search patterns, and optional affiliate tags live in `src/config/links.ts`.
- All starter content is typed and lives in `src/data/`.
- Tailwind v4 theme tokens and shadcn/ui aliases are configured.
- Vite uses a relative base path so static assets work on GitHub Pages project sites.
- The responsive shell uses a bottom navigation on phones, a slim top bar on tablets, and the full sticky desktop navigation.
- The landing hero, responsive fashion collage, category story filters, bestie share link, and system-aware manual dark mode are in place.
- Vibe cards include category, market, and budget filters; each opens an accessible mood board with shop searches.
- The five-question style quiz produces a shareable result card, and Outfit of the Day rotates by local calendar date.
- Search, price-filtered budget shortcuts, trends, gift ideas, the filterable store directory, sale watchlist, and inspiration wall are live.
- Vibes, outfits, and stores can be saved locally; recent store visits are remembered in the browser.
- Seasonal sale dates are estimates, not retailer announcements.
- The installable PWA manifest, 192 px and 512 px icons, and production-only service worker are configured for static hosting.
- The offline cache keeps the app shell and same-origin app files available. Product photography and retailer destinations are remote and require a connection.
- `.github/workflows/deploy.yml` builds and publishes `dist/` to GitHub Pages. Setup notes are in [GITHUB_PAGES.md](./GITHUB_PAGES.md).
- The requested viewport review is recorded in [RESPONSIVE_CHECKLIST.md](./RESPONSIVE_CHECKLIST.md).

## Run locally

```bash
npm install
npm run dev
```

## Build for static hosting

```bash
npm run build
npm run preview
```

The production site is written to `dist/`. Follow [GITHUB_PAGES.md](./GITHUB_PAGES.md) to publish with the included Actions workflow. The relative `base: "./"` works for repository subpaths and custom domains.

The service worker is registered on production builds and is not active on the Vite development server. Test installation and offline behavior from a secure HTTPS deployment or on localhost.

## Add shadcn/ui components

The project includes the shadcn/ui configuration and Radix primitives used by the requested component set. Use the shadcn CLI to add only the components the app needs; generated components belong in `src/components/ui/`.
