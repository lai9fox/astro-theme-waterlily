import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';
import dayjs from 'dayjs';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/articles' }),
  schema: z
    .object({
      title: z.string(),
      draft: z.boolean().default(false),
      cover: z.string().optional(),
      excerpt: z.string().optional(),
      tags: z.array(z.string()).optional(),
      category: z.string().optional(),
      date: z.coerce.date().optional(),
      update: z.coerce.date().optional(),
    })
    .transform((data) => {
      return {
        ...data,
        date: dayjs(data.date).format('YYYY-MM-DD'),
        update: dayjs(data.update).format('YYYY-MM-DD'),
      };
    }),
});

export const collections = { articles };
