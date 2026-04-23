import { z } from "zod";

export const bannerValidationSchema = z.object({
  title: z.string().optional(),
  subtitle: z.string().optional(),
  imageUrl: z.string().min(1, "Image URL is required"),
  isActive: z.boolean().optional(),
});