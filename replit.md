# Santa Cruz Martial Arts Academy — site clone + mobile app

Pixel-accurate React + Vite clone of the client's Wix site (santacruzmartialartsacademy.com), used as the starting point for a redesign, plus an Expo mobile companion app (`artifacts/scma-mobile`, previewPath `/scma-mobile/`) with Home / Programs / Gallery / Contact tabs sharing the same content and navy branding (#162b6f, Oswald headings).

## Run & Operate

- Workflow `artifacts/scma-clone: web` serves the site at previewPath `/`
- Workflow `artifacts/scma-mobile: expo` serves the mobile app (access via `$REPLIT_EXPO_DEV_DOMAIN`); verify with `pnpm --filter @workspace/scma-mobile run typecheck`
- `pnpm --filter @workspace/scma-clone run typecheck` — verify the clone app
- `pnpm run typecheck` — full typecheck across all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Clone app: React 19 + Vite, plain CSS (no Tailwind usage in the clone), no router, no backend

## Where things live

- `artifacts/scma-clone/src/index.css` — all styles (single stylesheet, section-by-section)
- `artifacts/scma-clone/src/components/` — Header, Hero, Shop, About, Programs, Gallery, Contact, MapSection, Footer, ChatWidget
- `artifacts/scma-clone/public/images/` — downloaded original site images (gallery images downscaled to 1200px tall)
- `clone-data/` — extraction artifacts from the original site: `detail.json` (exact text/styles), `image-map.json`, screenshots of original + clone for comparison

## Architecture decisions

- Static clone: contact form is client-side only (shows "Thanks for submitting!", no data sent anywhere)
- Gallery is a translateX slider with fixed per-slide widths (from the original), state-driven index, recomputed on resize
- Map is a Google Maps embed iframe with grayscale filter, matching the original
- Desktop-fixed layout matching the original Wix site (the original is not responsive either)

## Product

Single-page marketing site: hero, schedule product card, about, 8 program cards, photo gallery slider, contact form, map, footer.

## User preferences

- This is the client's own site; clone is a redesign starting point.

## Gotchas

- Image srcs must use `${import.meta.env.BASE_URL}images/<file>`
- Original reference screenshots for comparison live in `clone-data/screenshots/`

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
