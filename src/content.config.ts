import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const entry = (section: string) =>
  defineCollection({
    loader: glob({
      pattern: '*/index.md',
      base: `./src/content/${section}`,
      generateId: ({ entry }) => entry.split('/')[0],
    }),
    schema: ({ image }) =>
      z.object({
        title: z.string(),
        role: z.string().optional(),
        when: z.string(),
        sort: z.string(),
        summary: z.string(),
        images: z.array(z.object({ src: image(), alt: z.string() })).default([]),
        links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
        videos: z.array(z.object({ file: z.string(), label: z.string() })).default([]),
        document: z.object({ file: z.string(), label: z.string() }).optional(),
      }),
  });

export const collections = {
  professional: entry('professional'),
  projects: entry('projects'),
  leadership: entry('leadership'),
  classes: entry('classes'),
};
