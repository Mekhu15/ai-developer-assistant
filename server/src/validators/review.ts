import { z } from "zod";

export const reviewSchema = z.object({
  code: z.string().trim().min(1, "Code is required"),
  language: z.string().min(1, "Language is required"),
});