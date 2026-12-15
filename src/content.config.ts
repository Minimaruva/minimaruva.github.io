import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Writing: one Markdown file per post in src/content/posts/.
 * Files starting with "_" are ignored (see _template.md).
 */
const posts = defineCollection({
  loader: glob({ pattern: ['**/*.{md,mdx}', '!**/_*'], base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    draft: z.boolean().default(false),
  }),
});

/**
 * Projects: one MDX file per project in src/content/projects/.
 * The frontmatter fills the card on Home/Work; the body is the project's own page at /work/<file-name>/.
 * Set `hidden: true` to take a project off the site without deleting it.
 */
const projects = defineCollection({
  loader: glob({ pattern: ['**/*.{md,mdx}', '!**/_*'], base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    year: z.string(),
    role: z.string(),
    /** Short status shown in safelight on the card, e.g. "In progress". */
    status: z.string().optional(),
    summary: z.string(),
    tags: z.array(z.string()),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    image: z.object({
      src: z.string().optional(),
      scene: z.enum(['sun', 'sphere', 'rings', 'board', 'grid']).optional(),
      mode: z.enum(['bayer', 'halftone']).optional(),
      alt: z.string().optional(),
    }),
    /** Lower comes first on Work. */
    order: z.number(),
    /** Shown on Home (keep it to three). */
    featured: z.boolean().default(false),
    hidden: z.boolean().default(false),
  }),
});

export const collections = { posts, projects };
