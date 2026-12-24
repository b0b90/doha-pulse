// Create 480px and 800px WebP variants next to each photo in public/images (skips ones that exist).
import sharp from 'sharp';
import { readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
const root = 'public/images';
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
let made = 0;
for (const f of walk(root)) {
  if (!/\.webp$/.test(f) || /-(480|800)\.webp$/.test(f)) continue;
  for (const w of [480, 800]) {
    const out = f.replace(/\.webp$/, `-${w}.webp`);
    if (existsSync(out)) continue;
    await sharp(f).resize({ width: w, withoutEnlargement: true }).webp({ quality: 72 }).toFile(out);
    made++;
  }
}
console.log(`thumbnails created: ${made}`);

// Portrait crops for the homepage hero strip (tall, narrow tiles under a dark overlay).
for (const f of readdirSync('public/images/hero')) {
  if (!/^doha-\d+\.webp$/.test(f)) continue;
  const out = join('public/images/hero', f.replace(/\.webp$/, '-strip.webp'));
  if (existsSync(out)) continue;
  await sharp(join('public/images/hero', f)).resize({ width: 400, height: 720, fit: 'cover', position: 'centre' }).webp({ quality: 66 }).toFile(out);
  made++;
}
console.log(`total created: ${made}`);
