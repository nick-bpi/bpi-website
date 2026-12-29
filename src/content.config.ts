import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
// One Markdown file per article in src/content/blog/. The file name becomes the address.
export const collections = { blog: defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({ title: z.string(), description: z.string(), topic: z.enum(['Get found', 'Look after customers', 'Bring people in']), channel: z.string(), order: z.number(), date: z.coerce.date().optional() }),
}) };
