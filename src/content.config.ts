import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.string().optional(),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    sourceUrl: z.string(),
    published: z.boolean().default(true),
    readingTime: z.string().optional(),
  }),
});

export const collections = { writing };
