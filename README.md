# Doha Pulse — EV charging map of Doha, Qatar

The independent directory of every EV charging station in Doha: a live map
with verified locations, real power and connector specs, honest pricing,
plus a blog (e-cars, e-bikes, self-driving) and EV tools.

**Live site:** https://dohapulse.com (not deployed yet — see below)

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 4** + **shadcn/ui** (Radix)
- **Leaflet 1.9** (vanilla) + OpenStreetMap tiles — $0, no Google Maps bill
- **Supabase** (Postgres + Auth) — optional; the site runs fully on seed data without it
- Fonts via `next/font/google`: IBM Plex Sans Arabic, Fraunces, Amiri — self-hosted, $0
- Icons: Lucide only

Foundation: [nextjs-leaflet-starter](https://github.com/wellywahyudi/nextjs-leaflet-starter)
(Next.js 16 + Leaflet + shadcn/ui, MIT). Its map components, POI system,
search, dark mode and mobile drawer are kept — see `/map` for the full
starter map experience.

Design doctrine: Anthropic's `frontend-design` skill — see `DESIGN.md`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start
```

> Note for builds on this VM only: the egress proxy breaks Turbopack's
> Google Fonts fetch unless system TLS certificates are enabled — build
> with `NEXT_TURBOPACK_EXPERIMENTAL_USE_SYSTEM_TLS_CERTS=1 npm run build`.
> Vercel builds do not need this flag.

## Pages

| Route | What it is |
|---|---|
| `/` | Map home — Doha map with station pins, filters, side panel, near-me |
| `/directory` | Full station list: search, filters, sort |
| `/stations/[slug]` | Station detail: specs, connectors, pricing honesty, directions, report-a-problem |
| `/blog` + `/blog/[slug]` | Blog (Markdown in `content/blog/`) |
| `/tools` | Charging-time estimator, charging-cost estimator, connector guide |
| `/admin` | Admin panel (Supabase Auth-gated; preview mode without Supabase) |
| `/map` | Full starter map (POI manager, measurement, country search) |

## Data

- `data/stations.json` — 14 verified stations, typed in `types/station.ts`.
  Coordinates are OpenStreetMap geocodes; pins flagged `coordsApproximate`
  mark the landmark/district rather than the charger itself.
- `content/blog/` — 3 seeded articles, facts from the research report in
  `~/workspace/research_notes/doha-ev-charging-map-competitors-20261128-1338/report.md`.
- **Honesty rules:** no invented prices (pricing is `free-reported` /
  `check-tarsheed-app` / `variable`), no invented connector counts or kW,
  `reportedKw` only from driver check-ins.

## Supabase (optional)

See `SUPABASE_SETUP.md` for the exact steps: create the project in the
owner's account, run the SQL (tables + RLS), create one Auth user, add the
two `NEXT_PUBLIC_SUPABASE_*` variables. The admin panel stays in preview
mode until then.

## SEO

Per-page titles/descriptions, Open Graph + Twitter cards, canonical URLs,
hreflang `en`/`ar`, JSON-LD (WebSite, ItemList, Place + geo, BreadcrumbList,
BlogPosting, FAQPage), `sitemap.ts`, `robots.ts` (admin + API disallowed).
No tricks: no keyword stuffing, cloaking, hidden text, or fake reviews.

## Still needs the owner

1. **Supabase project** — create in Baber's account (see SUPABASE_SETUP.md).
2. **GitHub push** — repo is local only; push to `b0b90/doha-pulse` (or a new repo) when ready.
3. **Vercel deploy** — connect the repo, add the two Supabase env vars, point `dohapulse.com` at it.
4. **Verify the 14 pins on site** — 5 pins are approximate (Tesla/DFC, The Pearl, Qatar University Metro, Place Vendôme, HIA East Car Park); confirm exact charger positions and connector counts in the Tarsheed app.
5. **Photos** — no station photos yet; add Wikimedia Commons Doha photos with credit, or photos taken on site.
