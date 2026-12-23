import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    section: z.enum([
      '2026-2027',
      'scenarios',
      'ai-experience',
      'streaming',
      'remote-work',
      'online-learning',
      'multi-device',
      'network-experience',
      'traffic-guide',
      'brands',
      'daily-guide',
      'faq',
    ]),
    slug: z.string(),
    articleType: z.enum(['pillar', 'deep-guide', 'qa-article']),
    primaryKeyword: z.string(),
    secondaryKeywords: z.array(z.string()).default([]),
    answerFirst: z.string(),
    verifiedAt: z.string().default('2026-12-23'),
    sources: z.array(z.string()).default([]),
    relatedSlugs: z.array(z.string()).default([]),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

const brandReviews = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/brand-reviews' }),
  schema: z.object({
    brandSlug: z.string(),
    title: z.string(),
    verifiedAt: z.string().default('2026-12-23'),
  }),
});

export const collections = { articles, brandReviews };
