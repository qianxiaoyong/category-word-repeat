import { z } from "zod";

export const wordItemSchema = z.object({
  id: z.string().min(1),
  textEn: z.string().min(1),
  translationZh: z.string().min(1),
  imagePath: z.string().startsWith("/"),
  audioPath: z.string().startsWith("/"),
  rewardCardImagePath: z.string().startsWith("/").optional(),
  order: z.number().int().positive(),
});

export const wordCategorySchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  nameEn: z.string().min(1),
  nameZh: z.string().min(1),
  descriptionZh: z.string().min(1),
  coverImagePath: z.string().startsWith("/"),
  order: z.number().int().positive(),
  enabled: z.boolean(),
  words: z.array(wordItemSchema).length(8),
});

export const categoriesSchema = z.array(wordCategorySchema).length(3);
