#!/usr/bin/env node
/**
 * IndexNow ping for dohapulse.com (Bing, Yandex and the other participating
 * engines share submissions; Google does not participate).
 *
 * Usage:
 *   node scripts/indexnow.mjs --all        every URL in dist/sitemap-0.xml
 *   node scripts/indexnow.mjs --changed    URLs affected by $CHANGED_FILES
 *   node scripts/indexnow.mjs <url> ...    explicit URLs
 *   add --dry-run to print the payload without sending or waiting.
 *
 * The key file must be live at https://dohapulse.com/<key>.txt before the
 * ping is accepted, so after a deploy this waits for Hostinger to pull the
 * deploy branch (up to ~5 minutes) before sending.
 */
import { readFileSync, existsSync } from 'node:fs';

const HOST = 'dohapulse.com';
const KEY = '6d7528926a1aa3e91007581aea636895';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const mode = args.includes('--all') ? 'all' : args.includes('--changed') ? 'changed' : 'urls';

const core = ['/', '/ar/', '/stations/', '/ar/stations/', '/guides/', '/about/',
  '/tools/charging-cost/', '/ar/tools/charging-cost/'];
const abs = (paths) => [...new Set(paths)].map((p) => `https://${HOST}${p}`);

function stationPaths() {
  const { stations } = JSON.parse(readFileSync('src/data/stations.json', 'utf8'));
  return stations.flatMap((s) => [`/stations/${s.slug}/`, `/ar/stations/${s.slug}/`]);
}

function urlsForChanged(files) {
  const paths = new Set();
  for (const file of files) {
    if (file === 'src/data/stations.json') {
      core.forEach((p) => paths.add(p));
      stationPaths().forEach((p) => paths.add(p));
    } else if (file.startsWith('src/content/guides/') && file.endsWith('.md')) {
      const slug = file.split('/').at(-1).replace(/\.md$/, '');
      ['/', '/ar/', '/guides/', `/guides/${slug}/`].forEach((p) => paths.add(p));
    } else if (file.startsWith('src/pages/about/')) {
      paths.add('/about/');
    } else if (file.includes('tools/charging-cost') || file.endsWith('CostTool.astro')) {
      paths.add('/tools/charging-cost/');
      paths.add('/ar/tools/charging-cost/');
    } else if (file.startsWith('src/') || file.startsWith('public/')) {
      // Shared layout/component/style change: ping the core pages. Station
      // and guide pages get pinged when their own data/content changes.
      core.forEach((p) => paths.add(p));
    }
  }
  return abs([...paths]);
}

function allUrls() {
  if (!existsSync('dist/sitemap-0.xml')) {
    throw new Error('dist/sitemap-0.xml not found — run npm run build first');
  }
  const xml = readFileSync('dist/sitemap-0.xml', 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

let urlList;
if (mode === 'all') urlList = allUrls();
else if (mode === 'changed') {
  const files = (process.env.CHANGED_FILES ?? '').split('\n').map((s) => s.trim()).filter(Boolean);
  urlList = urlsForChanged(files);
} else urlList = args.filter((a) => a.startsWith('http'));

if (urlList.length === 0) {
  console.log('IndexNow: no URLs to submit, skipping.');
  process.exit(0);
}

const payload = { host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList };
console.log(`IndexNow: ${urlList.length} URL(s)`);
urlList.forEach((u) => console.log(`  ${u}`));
if (dryRun) {
  console.log('Dry run, not sending.');
  process.exit(0);
}

// Wait for the key file to be live (Hostinger pulls the deploy branch async).
const deadline = Date.now() + 5 * 60_000;
for (;;) {
  try {
    const res = await fetch(KEY_LOCATION);
    if (res.ok && (await res.text()).trim() === KEY) break;
  } catch { /* not live yet */ }
  if (Date.now() > deadline) {
    console.error(`IndexNow: key file not live at ${KEY_LOCATION} after 5 minutes, giving up.`);
    process.exit(1);
  }
  console.log('IndexNow: waiting for key file to go live…');
  await new Promise((r) => setTimeout(r, 15_000));
}

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});
console.log(`IndexNow: endpoint replied ${res.status}`);
if (res.status !== 200 && res.status !== 202) {
  console.error(`IndexNow: submission not accepted (${res.status}).`);
  process.exit(1);
}
console.log('IndexNow: submitted. Receipt only — crawling/indexing is up to each engine.');
