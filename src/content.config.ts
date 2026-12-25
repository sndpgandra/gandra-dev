import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const basePostSchema = z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
  sample: z.boolean().default(false),
  sourceUrl: z.string().url().optional(),
  sourceLabel: z.string().optional(),
});

const architecture = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/architecture' }),
  schema: basePostSchema,
});

const dataInsights = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/data-insights' }),
  schema: basePostSchema,
});

const scripts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/scripts' }),
  schema: basePostSchema.extend({
    language: z.enum(['bash', 'zsh', 'python', 'awk', 'sql', 'sh']).default('bash'),
    usage: z.string().optional(),
    dependencies: z.array(z.string()).default([]),
  }),
});

export const collections = {
  architecture,
  'data-insights': dataInsights,
  scripts,
};
