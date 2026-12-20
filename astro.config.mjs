// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, readdirSync } from 'node:fs';

// Real lastmod dates for the sitemap: station pages use their sourceChecked
// date, guides use their front-matter date, everything else uses the newest
// of those. Never stamp build time — that would claim every page changed on
// every deploy.
const stations = JSON.parse(
  readFileSync(new URL('./src/data/stations.json', import.meta.url), 'utf8'),
).stations;
const stationDate = new Map(stations.map((s) => [s.slug, s.sourceChecked]));
const guideDate = new Map();
for (const dir of ['./src/content/guides/', './src/content/guides-ar/']) {
 for (const file of readdirSync(new URL(dir, import.meta.url))) {
  if (!file.endsWith('.md')) continue;
  const text = readFileSync(new URL(`${dir}${file}`, import.meta.url), 'utf8');
  const date = text.match(/^date:\s*"?([\d-]+)"?/m)?.[1];
  if (date) guideDate.set(file.replace(/\.md$/, ''), date);
 }
}
const newest = [...stationDate.values(), ...guideDate.values()].sort().at(-1);

function lastmodFor(url) {
  const path = new URL(url).pathname;
  const station = path.match(/\/stations\/([^/]+)\/$/)?.[1];
  if (station && stationDate.has(station)) return stationDate.get(station);
  const guide = path.match(/\/guides\/([^/]+)\/$/)?.[1];
  if (guide && guideDate.has(guide)) return guideDate.get(guide);
  return newest;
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
        item.lastmod = lastmodFor(item.url);
        return item;
      },
    }),
  ],
});
