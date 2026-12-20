# DohaPulse

The independent guide to driving electric in Qatar: public EV charging
stations in Doha and Lusail, charging costs in QAR, and what to do nearby
while you charge. English and Arabic versions. https://dohapulse.com

## Stack

- **Astro 7**, static output (plain HTML/CSS, a few kB of JS per page)
- **MapLibre GL** + **OpenFreeMap** tiles for the station map, loaded only when a visitor opens it
- Self-hosted fonts: Readex Pro (Arabic + Latin), Reem Kufi (display Arabic)
- No tracking, no cookies, no external scripts on page load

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
- Admin dashboard (Payload CMS) for editing stations and guides
- Analytics (Umami, self-hosted) — needs an instance/domain first; CSP in
  `public/.htaccess` must allow its host before the snippet will run
- IndexNow is wired: key file in `public/`, `scripts/indexnow.mjs` pings
  changed URLs after each deploy (`npm run indexnow` pings every sitemap URL)
