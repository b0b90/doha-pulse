import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '../lib/site';

export async function GET(context: APIContext) {
  const guides = await getCollection('guides');
  const news = await getCollection('news');
  const items = [
    ...guides.map((g) => ({ g, kind: 'guides' })),
    ...news.map((g) => ({ g, kind: 'news' })),
  ].sort((a, b) => +b.g.data.date - +a.g.data.date);
  return rss({
    title: SITE.name,
    description: SITE.description.en,
    site: context.site!,
    items: items.map(({ g, kind }) => ({
      title: g.data.title,
      description: g.data.excerpt,
      pubDate: g.data.updated ?? g.data.date,
      link: `/${kind}/${g.id}/`,
      categories: g.data.tags,
      author: g.data.author,
    })),
    customData: '<language>en</language>',
  });
}
