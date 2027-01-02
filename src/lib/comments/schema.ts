import { z } from "zod";

export const COMMENT_MAX = 1000;

export const commentSectionIds = [
  "hero",
  "scroll",
  "about",
  "homebase",
  "projects",
  "playground",
  "footer",
  "works",
  "case-study",
  "about-page",
  "playground-page",
  "experiment",
  "article",
  "contact",
] as const;

export const commentInputSchema = z.object({
  page: z
    .string()
    .trim()
    .min(1)
    .max(120)
    .regex(/^\/[a-z0-9\-/_]*$/i),
  sectionId: z.enum(commentSectionIds),
  x: z.number().min(0).max(1),
  y: z.number().min(0).max(1),
  width: z.number().min(0).max(1).optional(),
  height: z.number().min(0).max(1).optional(),
  text: z.string().trim().min(1).max(COMMENT_MAX),
  name: z.string().trim().max(80).optional(),
  email: z.union([z.literal(""), z.string().trim().email().max(120)]).optional(),
  website: z.string().max(0).optional(),
});

export type CommentInput = z.infer<typeof commentInputSchema>;

export type StoredComment = CommentInput & {
  id: string;
  createdAt: string;
};
