import { z } from "zod";

export const publishStatusSchema = z.enum(["draft", "published", "archived"]);

export const projectSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  summary: z.string(),
  category: z.string(),
  role: z.string().optional(),
  featured: z.boolean(),
  order: z.number().int(),
  status: publishStatusSchema,
  overview: z.string().optional(),
  medium: z.string().optional(),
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
