import { getCollection } from 'astro:content';
import { stations, PRICING } from '../lib/stations';
import { HUBS, hubStations } from '../lib/hubs';
import { SITE } from '../lib/site';

export async function GET() {
  const guides = await getCollection('guides');
  const news = await getCollection('news');
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description.en}`,
    '',
    'Independent; not affiliated with Kahramaa or any government body. Every station page states when its data was last checked. We never invent prices, power ratings or plug counts.',
    '',
    '## Stations',
    '',
    `- [All EV charging stations in Qatar](${SITE.url}/stations/): ${stations.length} public sites`,
    `- [Arabic station directory](${SITE.url}/ar/stations/)`,
    ...stations.map((s) => `- [${s.name.en}](${SITE.url}/stations/${s.slug}/): ${s.district}, ${s.maxKw ? `${s.maxKw} kW${s.powerUnverified ? ' (unverified)' : ''}` : 'power unconfirmed'} ${s.connectors.map((c) => c.type).join('/') || 'plug unconfirmed'}, ${PRICING[s.pricing].en.toLowerCase()}, sources checked ${s.sourceChecked}`),
    '',
    '## Browse by area and type',
    '',
    ...HUBS.map((h) => `- [${h.title.en}](${SITE.url}/stations/${h.slug}/): ${hubStations(h).length} stations`),
    '',
    '## Guides',
    '',
    ...guides.map((g) => `- [${g.data.title}](${SITE.url}/guides/${g.id}/): ${g.data.excerpt}`),
    '',
    '## News',
    '',
    ...news.map((g) => `- [${g.data.title}](${SITE.url}/news/${g.id}/): ${g.data.excerpt}`),
    '',
    '## Tools',
    '',
    `- [EV charging cost calculator (QAR)](${SITE.url}/tools/charging-cost/)`,
    '',
    '## Optional',
    '',
    `- [About and how we verify](${SITE.url}/about/)`,
    `- [RSS feed](${SITE.url}/rss.xml)`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
