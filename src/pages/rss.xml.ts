import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../config/site';
import { getAllIndexedItems } from '../lib/content';

export async function GET(context: APIContext) {
  const items = await getAllIndexedItems();

  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: items.map((item) => ({
      title: `[${item.section}] ${item.title}`,
      description: item.description,
      pubDate: new Date(item.pubDate),
      link: item.href,
      categories: [item.section, ...item.tags],
    })),
    customData: '<language>en-us</language>',
  });
}
