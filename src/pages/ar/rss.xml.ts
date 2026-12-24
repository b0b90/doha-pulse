import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '../../lib/site';

export async function GET(context: APIContext) {
  const guides = await getCollection('guidesAr');
  const news = await getCollection('newsAr');
  const items = [
    ...guides.map((g) => ({ g, kind: 'guides' })),
    ...news.map((g) => ({ g, kind: 'news' })),
  ].sort((a, b) => +b.g.data.date - +a.g.data.date);
  return rss({
    title: `${SITE.nameAr} | ${SITE.name}`,
    description: SITE.description.ar,
    site: context.site!,
    items: items.map(({ g, kind }) => ({
      title: g.data.title,
      description: g.data.excerpt,
      pubDate: g.data.updated ?? g.data.date,
      link: `/ar/${kind}/${g.id}/`,
      categories: g.data.tags,
      author: g.data.author,
    })),
    customData: '<language>ar</language>',
  });
}
