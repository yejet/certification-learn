import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const skills = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/skills' }),
  schema: z.object({
    id: z.string().regex(/^D\d\.\d$/),
    domain: z.string().regex(/^D\d$/),
    title: z.string(),
    summary: z.string(),
    items: z.array(
      z.object({
        id: z.string().regex(/^D\d\.\d\.\d$/),
        title: z.string(),
        priority: z.enum(['high', 'medium', 'low']),
        sources: z.array(z.string()).default([]),
      }),
    ),
  }),
});

const compare = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/compare' }),
  schema: z.object({
    title: z.string(),
    items: z.array(z.string()).default([]),
  }),
});

export const collections = { skills, compare };
