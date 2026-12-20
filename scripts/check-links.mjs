#!/usr/bin/env node
/** Verify every internal link/asset in dist/ resolves to a built file. */
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
if (!existsSync(DIST)) { console.error('dist/ missing — run npm run build first'); process.exit(1); }

const htmlFiles = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (name.endsWith('.html')) htmlFiles.push(path);
  }
})(DIST);

const broken = [];
let checked = 0;
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (!ref.startsWith('/') || ref.startsWith('//')) continue;
    const path = decodeURIComponent(ref.split(/[?#]/)[0]);
    if (!path) continue;
    checked++;
    const candidates = path.endsWith('/')
      ? [join(DIST, path, 'index.html')]
      : [join(DIST, path), join(DIST, path, 'index.html'), join(DIST, `${path}.html`)];
    if (!candidates.some((c) => existsSync(c))) broken.push(`${file} -> ${ref}`);
  }
}
console.log(`Link check: ${checked} internal refs in ${htmlFiles.length} pages, ${broken.length} broken`);
broken.forEach((b) => console.error(`  BROKEN ${b}`));
process.exit(broken.length ? 1 : 0);
