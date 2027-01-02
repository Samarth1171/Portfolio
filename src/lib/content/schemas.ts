import { z } from "zod";

export const publishStatusSchema = z.enum(["draft", "published", "archived"]);

export const projectSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  summary: z.string(),
  category: z.string(),
  role: z.string().optional(),
  team: z.string().optional(),
  tagline: z.string().optional(),
  featured: z.boolean(),
  live: z.boolean().optional(),
  liveUrl: z.string().url().optional(),
  order: z.number().int(),
  status: publishStatusSchema,
  overview: z.string().optional(),
  medium: z.string().optional(),
  timeline: z.string().optional(),
  problem: z.string().optional(),
  approach: z.string().optional(),
  outcome: z.string().optional(),
  facts: z
    .array(z.object({ label: z.string(), value: z.string() }))
    .optional(),
  metricValue: z.string().optional(),
  metricLabel: z.string().optional(),
  gallery: z
    .array(
      z.object({
        src: z.string(),
        alt: z.string(),
        caption: z.string().optional(),
      }),
    )
    .optional(),
  decisions: z
    .array(
      z.object({
        title: z.string(),
        body: z.string(),
        imageSrc: z.string().optional(),
        imageAlt: z.string().optional(),
      }),
    )
    .optional(),
  behanceUrl: z.string().url().optional(),
  behanceEmbedUrl: z.string().url().optional(),
  behanceId: z.string().optional(),
  coverSrc: z.string().optional(),
  coverUrl: z.string().url().optional(),
  publishedAt: z.string().optional(),
  tools: z.array(z.string()).optional(),
});

export const experimentSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  summary: z.string(),
  category: z.string(),
  status: publishStatusSchema,
});

export const postSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  excerpt: z.string(),
  date: z.string().optional(),
  readingTime: z.number().optional(),
  status: publishStatusSchema,
});

export const canvasPhotoSchema = z.object({
  id: z.string().min(1),
  index: z.number().int().positive(),
  title: z.string().min(1),
  caption: z.string(),
  alt: z.string(),
  src: z.string().optional(),
  x: z.number(),
  y: z.number(),
  width: z.number().positive(),
  height: z.number().positive(),
  order: z.number().int(),
  visible: z.boolean(),
});
