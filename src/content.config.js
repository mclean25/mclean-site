import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";

const posts = defineCollection({
  // Load Markdown and MDX files in the `src/content/posts/` directory.
  loader: glob({ base: "./src/content/posts", pattern: "**/*.{md,mdx}" }),
  // Type-check frontmatter using a schema
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    pubDate: z.coerce.date(),
    description: z.string().optional(),
  }),
});

const recipes = defineCollection({
  loader: glob({ base: "./src/content/recipes", pattern: "**/*.json" }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    pubDate: z.coerce.date(),
    servings: z.string(),
    equipment: z.string().optional(),
    description: z.string().optional(),
    columnWidths: z.array(z.string()).optional(),
    ingredients: z.array(
      z.object({
        id: z.string(),
        amount: z.string().optional(),
        name: z.string(),
      }),
    ),
    steps: z.array(
      z.object({
        title: z.string(),
        detail: z.string().optional(),
        col: z.number().int().min(1),
        colSpan: z.number().int().min(1).default(1),
        from: z.string(),
        to: z.string(),
        highlight: z.boolean().default(false),
      }),
    ),
    notes: z.array(z.string()).optional(),
  }),
});

export const collections = { posts, recipes };
