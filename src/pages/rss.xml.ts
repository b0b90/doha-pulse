import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '../lib/site';

export async function GET(context: APIContext) {
  const guides = (await getCollection('guides')).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: SITE.name,
    description: SITE.description.en,
    site: context.site!,
    items: guides.map((g) => ({
      title: g.data.title,
      description: g.data.excerpt,
      pubDate: g.data.date,
      link: `/guides/${g.id}/`,
      categories: g.data.tags,
    })),
    customData: '<language>en</language>',
  });
}
