# DohaPulse

The independent guide to driving electric in Qatar: public EV charging
stations in Doha and Lusail, charging costs in QAR, and what to do nearby
while you charge. English and Arabic versions. https://dohapulse.com

## Stack

- **Astro 7**, static output (plain HTML/CSS, a few kB of JS per page)
- **MapLibre GL** + **OpenFreeMap** tiles for the station map, loaded only when a visitor opens it
- Self-hosted fonts: Readex Pro (Arabic + Latin), Reem Kufi (display Arabic)
- Google Analytics 4 when `PUBLIC_GA_MEASUREMENT_ID` is set at build time
  (see `.env.example`); no other external scripts on page load

Lighthouse (mobile, local build): 100 / 100 / 100 / 100 on home, stations, station, guide and tool pages.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
npm run preview
```

## Content

| What | Where |
|---|---|
| Stations | `src/data/stations.json` (rules in `src/lib/stations.ts`) |
| Guides and news | `src/content/guides/*.md` (Markdown with front matter) |
| Site name, tagline, UI strings | `src/lib/site.ts` |
| Colours and type | `src/styles/global.css` |

Honesty rules for station data: never invent a price, power rating or plug
count (unknown = `null`); `sourceChecked` is the date sources were last checked;
`fieldVisit` is the date of our own in-person check (shows the "Checked in
person" badge); `coordsApproximate` marks pins on the venue, not the bay.

## Pages

| URL | Page |
|---|---|
| `/` and `/ar/` | Home |
| `/stations/` and `/ar/stations/` | All stations: filters, search, nearest to me, map |
| `/stations/<slug>/` and `/ar/stations/<slug>/` | Station page |
| `/guides/` and `/guides/<slug>/` | Guides and news |
| `/tools/charging-cost/` and `/ar/tools/charging-cost/` | Cost calculator |
| `/about/` | About and how we verify |
| `/admin/` | Candidate review queue (noindex, not in sitemap) |
| `/sitemap-index.xml`, `/rss.xml`, `/llms.txt`, `/robots.txt` | For search engines and AI tools |

SEO built in: per-page titles and descriptions, canonical URLs, hreflang
en/ar/x-default, Open Graph, JSON-LD (WebSite, Organization, ItemList, Place,
BreadcrumbList, Article, WebApplication), sitemap with language alternates.

## Deploy (Hostinger)

GitHub Actions (`.github/workflows/deploy.yml`) builds every push to `main`
and publishes `dist/` to the **`deploy`** branch. In hPanel → Git, point the
deployment at the `deploy` branch (directory: `public_html`) with auto-deploy on.
`public/.htaccess` adds HTTPS redirects, security headers and caching.

## To do

- Station field visits: fill `fieldVisit`, exact coordinates and plug counts
- Station photos from visits (AVIF/WebP via Astro Image)
- Arabic versions of the guides; named author on the About page
- Richer station editing (facilities/photos are edited in `src/data/stations.json` and `src/lib/images.ts` for now)

## Adding new stations (fetch + approve)

1. `OCM_API_KEY=… npm run fetch-candidates` — pulls Qatar POIs from Open
   Charge Map (free key from openchargemap.org/profile/applications; the key
   is read from the environment only, never commit it) and OpenStreetMap
   Overpass (`amenity=charging_station`), diffs them against
   `src/data/stations.json`, and writes the review queue to
   `src/data/candidates.json`.
2. Open `/admin/` (local dev or live; noindex, excluded from the sitemap),
   Approve or Reject each candidate. Decisions live in your browser's
   localStorage.
3. Export the approved JSON from `/admin/`, merge the entries into
   `src/data/stations.json` by hand (Arabic name/notes, district, area tag,
   facilities from official sources), then commit and push.

Honest limit: DohaPulse is a static site, so `/admin/` cannot write to the
repository or publish by itself. Approval only prepares the export file;
the merge + commit is the publishing step. Nothing from OCM/OSM goes live
without that human review.
- IndexNow is wired: key file in `public/`, `scripts/indexnow.mjs` pings
  changed URLs after each deploy (`npm run indexnow` pings every sitemap URL)
