import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export async function GET(context: { site: URL }) {
  const articles = (await getCollection('articles')).sort((a, b) => a.data.order - b.data.order);
  return rss({
    title: `${SITE.brandZh}｜${SITE.brandEn}`,
    description: SITE.homeDescription,
    site: context.site ?? SITE.domain,
    items: articles.map((post) => ({
      title: post.data.title,
      pubDate: new Date(post.data.verifiedAt),
      description: post.data.description,
      link: `/${post.data.section}/${post.data.slug}/`,
    })),
    customData: '<language>zh-cn</language>',
  });
}
