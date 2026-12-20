#!/usr/bin/env node
/**
 * Fetch candidate new/updated Qatar charging stations for human review.
 *
 * Sources:
 *   - Open Charge Map API (needs a free key: OCM_API_KEY=... npm run fetch-candidates)
 *   - OpenStreetMap Overpass (amenity=charging_station in Qatar, no key)
 *
 * Diffs both against src/data/stations.json (match by ~300 m proximity or
 * source id in sourceUrl) and writes the review queue to
 * src/data/candidates.json. Nothing is published automatically: open
 * /admin/ (npm run dev, or the live page), approve/reject, export the
 * approved JSON, merge it into src/data/stations.json by hand, commit.
 * The API key is read from the environment only and never written to disk.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const OUT = 'src/data/candidates.json';
const { stations } = JSON.parse(readFileSync('src/data/stations.json', 'utf8'));

const distKm = (a, b) => {
  const r = (d) => (d * Math.PI) / 180;
  const h = Math.sin(r(b.lat - a.lat) / 2) ** 2
    + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(r(b.lng - a.lng) / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
};
const match = (c) => stations
  .map((s) => ({ s, km: distKm(s, c) }))
  .sort((a, b) => a.km - b.km)[0];

function classify(c) {
  const m = match(c);
  if (!m || m.km > 0.3) return { ...c, kind: 'new', matchedSlug: null };
  const changes = [];
  if (c.maxKw && m.s.maxKw && c.maxKw !== m.s.maxKw) changes.push(`maxKw ${m.s.maxKw} -> ${c.maxKw}`);
  if (c.operator && m.s.operator && !m.s.operator.toLowerCase().includes(c.operator.toLowerCase())
      && !c.operator.toLowerCase().includes(m.s.operator.toLowerCase())) {
    changes.push(`operator "${m.s.operator}" vs "${c.operator}"`);
  }
  if (m.km > 0.05) changes.push(`pin ${Math.round(m.km * 1000)} m from ours`);
  return { ...c, kind: changes.length ? 'changed' : 'known', matchedSlug: m.s.slug, changes };
}

async function fromOCM() {
  const key = process.env.OCM_API_KEY;
  if (!key) { console.warn('OCM skipped: set OCM_API_KEY (free key from openchargemap.org/profile/applications)'); return []; }
  const url = 'https://api.openchargemap.io/v3/poi/?output=json&countrycode=QA&maxresults=500&compact=false&verbose=false&key='
    + encodeURIComponent(key);
  const res = await fetch(url, { headers: { 'User-Agent': 'DohaPulse candidate fetch (dohapulse.com)' } });
  if (!res.ok) throw new Error(`OCM API ${res.status}`);
  const pois = await res.json();
  return pois.map((poi) => {
    const conns = (poi.Connections ?? []).map((c) => ({
      type: c.ConnectionType?.Title ?? 'Unknown',
      kw: c.PowerKW ?? null,
      count: c.Quantity ?? null,
    }));
    return {
      id: `ocm-${poi.ID}`,
      source: 'Open Charge Map',
      sourceUrl: `https://openchargemap.org/site/poi/details/${poi.ID}`,
      name: poi.AddressInfo?.Title ?? 'Untitled',
      address: [poi.AddressInfo?.AddressLine1, poi.AddressInfo?.Town].filter(Boolean).join(', '),
      lat: poi.AddressInfo?.Latitude, lng: poi.AddressInfo?.Longitude,
      operator: poi.OperatorInfo?.Title ?? null,
      connectors: conns,
      maxKw: Math.max(0, ...conns.map((c) => c.kw ?? 0)) || null,
      status: poi.StatusType?.Title ?? null,
      usageCost: poi.UsageCost ?? null,
      lastVerified: poi.DateLastVerified ?? poi.DateLastStatusUpdate ?? null,
    };
  }).filter((c) => c.lat && c.lng);
}

async function fromOSM() {
  const query = `[out:json][timeout:60];
    area["ISO3166-1"="QA"][admin_level=2]->.qa;
    (node["amenity"="charging_station"](area.qa);
     way["amenity"="charging_station"](area.qa););
    out center tags;`;
  let res;
  for (const host of ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter']) {
    res = await fetch(host, {
      method: 'POST',
      headers: { 'User-Agent': 'DohaPulse candidate fetch (dohapulse.com)', 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'data=' + encodeURIComponent(query),
    }).catch(() => null);
    if (res?.ok) break;
  }
  if (!res?.ok) throw new Error(`Overpass ${res?.status ?? 'unreachable'}`);
  const { elements } = await res.json();
  return elements.map((el) => {
    const t = el.tags ?? {};
    const kw = parseFloat(t['charging_station:output'] ?? t.maxpower ?? '') || null;
    return {
      id: `osm-${el.type}-${el.id}`,
      source: 'OpenStreetMap',
      sourceUrl: `https://www.openstreetmap.org/${el.type}/${el.id}`,
      name: t.name ?? t.operator ?? t.brand ?? 'Unnamed charging station',
      address: [t['addr:street'], t['addr:city']].filter(Boolean).join(', '),
      lat: el.lat ?? el.center?.lat, lng: el.lon ?? el.center?.lon,
      operator: t.operator ?? t.brand ?? null,
      connectors: [],
      maxKw: kw,
      status: null,
      usageCost: t.fee === 'yes' ? 'fee=yes' : t.fee === 'no' ? 'fee=no' : null,
      lastVerified: null,
      tags: t,
    };
  }).filter((c) => c.lat && c.lng);
}

const fetchedAt = new Date().toISOString();
let candidates = [];
for (const [label, fn] of [['OCM', fromOCM], ['OSM', fromOSM]]) {
  try {
    const rows = (await fn()).map(classify);
    console.log(`${label}: ${rows.length} Qatar POIs (${rows.filter((r) => r.kind === 'new').length} new, ${rows.filter((r) => r.kind === 'changed').length} changed)`);
    candidates.push(...rows);
  } catch (e) {
    console.error(`${label} failed: ${e.message}`);
  }
}
// De-dupe same place reported by both sources (keep first, note the other).
const deduped = [];
for (const c of candidates) {
  const twin = deduped.find((d) => distKm(d, c) < 0.15);
  if (twin) { twin.alsoIn = [...(twin.alsoIn ?? []), c.sourceUrl]; continue; }
  deduped.push(c);
}
const queue = deduped.filter((c) => c.kind !== 'known');
writeFileSync(OUT, JSON.stringify({ fetchedAt, candidates: queue }, null, 2) + '\n');
console.log(`Wrote ${queue.length} candidates for review to ${OUT}. Open /admin/ to approve or reject.`);
