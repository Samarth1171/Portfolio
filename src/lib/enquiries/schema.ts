import { z } from "zod";

export const enquiryTopics = ["Job / internship", "Collaboration", "Something else"] as const;

export const enquiryInputSchema = z.object({
  name: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(120),
  topic: z.enum(enquiryTopics),
  message: z.string().trim().min(1).max(2000),
  website: z.string().max(0).optional(),
});

export type EnquiryInput = z.infer<typeof enquiryInputSchema>;
