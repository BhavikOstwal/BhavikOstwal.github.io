import { defineCollection, z } from 'astro:content';
const entries = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    kind: z.enum(['article','video','book','paper','repository','course','podcast','note','project','other']).default('article'),
    sourceType: z.enum(['website','youtube','github','local','image','audio','pdf','other']).default('website'),
    url: z.string().url().optional(),
    author: z.string().optional(),
    tags: z.array(z.string()).default([]),
    status: z.enum(['saved','reading','read','studied','recommended','in-progress','completed']).default('saved'),
    description: z.string().optional(),
    importance: z.enum(['essential','useful','interesting']).optional(),
    cover: z.string().optional(),
    media: z.string().optional(),
    featured: z.boolean().default(false)
  })
});
export const collections = { entries };
