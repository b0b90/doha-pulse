import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guideSchema = z.object({
  title: z.string(),
  excerpt: z.string(),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  author: z.string().default('DohaPulse'),
  tags: z.array(z.string()).default([]),
  coverAlt: z.string().optional(),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: guideSchema,
});

const guidesAr = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides-ar' }),
  schema: guideSchema,
});

export const collections = { guides, guidesAr };
