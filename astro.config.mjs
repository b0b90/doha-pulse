// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, readdirSync } from 'node:fs';

// Truthful lastmod only: station pages use sourceChecked, articles use
// updated ?? date, and shared pages use the date they were actually changed
// in the 24 Dec 2026 build (or their content date). Pages with no honest
// date get no lastmod at all — omission is safe, fabrication is not.
const stations = JSON.parse(
  readFileSync(new URL('./src/data/stations.json', import.meta.url), 'utf8'),
).stations;
const stationDate = new Map(stations.map((s) => [s.slug, s.sourceChecked]));
const articleDate = new Map();
for (const dir of ['./src/content/guides/', './src/content/guides-ar/', './src/content/news/', './src/content/news-ar/']) {
  for (const file of readdirSync(new URL(dir, import.meta.url))) {
    if (!file.endsWith('.md')) continue;
    const text = readFileSync(new URL(`${dir}${file}`, import.meta.url), 'utf8');
    const updated = text.match(/^updated:\s*"?([\d-]+)"?/m)?.[1];
    const date = text.match(/^date:\s*"?([\d-]+)"?/m)?.[1];
    const kind = dir.includes('news') ? 'news' : 'guides';
    if (updated || date) articleDate.set(`${kind}/${file.replace(/\.md$/, '')}`, updated ?? date);
  }
}
const maxOf = (dates) => [...dates].sort().at(-1);
const FIXED = {
  '/': '2026-12-24', '/ar/': '2026-12-24',
  '/stations/': maxOf(stationDate.values()), '/ar/stations/': maxOf(stationDate.values()),
  '/guides/': maxOf([...articleDate].filter(([k]) => k.startsWith('guides/')).map(([, v]) => v)),
  '/ar/guides/': maxOf([...articleDate].filter(([k]) => k.startsWith('guides/')).map(([, v]) => v)),
  '/news/': maxOf([...articleDate].filter(([k]) => k.startsWith('news/')).map(([, v]) => v)),
  '/ar/news/': maxOf([...articleDate].filter(([k]) => k.startsWith('news/')).map(([, v]) => v)),
  '/tools/charging-cost/': '2026-12-24', '/ar/tools/charging-cost/': '2026-12-24',
  '/about/': '2026-12-24', '/ar/about/': '2026-12-24',
};
const POLICY_DATE = '2026-12-20'; // policies.ts last-updated date
const HUB_DATE = '2026-12-24'; // hub copy rewritten in this build
const HUBS = new Set(['lusail', 'fast-dc', 'malls', 'metro', '24-hours', 'ccs2', 'kahramaa-tarsheed', 'tesla', 'woqod']);

function lastmodFor(url) {
  const path = new URL(url).pathname;
  if (FIXED[path]) return FIXED[path];
  const station = path.match(/\/stations\/([^/]+)\/$/)?.[1];
  if (station && HUBS.has(station)) return HUB_DATE;
  if (station && stationDate.has(station)) return stationDate.get(station);
  const article = path.match(/\/(guides|news)\/([^/]+)\/$/);
  if (article) return articleDate.get(`${article[1]}/${article[2]}`);
  if (/^\/(ar\/)?(privacy|terms|cookies|disclaimer|contact|editorial-policy)\/$/.test(path)) return POLICY_DATE;
  return undefined;
}

export default defineConfig({
  site: 'https://dohapulse.com',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', ar: 'ar' } },
      filter: (page) => !page.includes('/404') && !page.includes('/admin'),
      serialize(item) {
        const lastmod = lastmodFor(item.url);
        if (lastmod) item.lastmod = lastmod;
        else delete item.lastmod;
        return item;
      },
    }),
  ],
});
