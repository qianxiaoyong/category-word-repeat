import { z } from "zod";
import { ANALYTICS_EVENT_NAMES } from "@/types/analytics";

const forbiddenKeys = ["audio", "blob", "recordingBase64"] as const;

export const learningEventSchema = z
  .object({
    sessionId: z.string().uuid(),
    source: z.string().max(50).default("direct"),
    eventName: z.enum(ANALYTICS_EVENT_NAMES),
    pagePath: z.string().min(1).max(200),
    categorySlug: z.string().max(50).optional(),
    wordId: z.string().max(100).optional(),
    wordIndex: z.number().int().min(0).max(100).optional(),
    properties: z
      .record(
        z.string(),
        z.union([z.string(), z.number(), z.boolean(), z.null()])
      )
      .optional()
      .default({}),
  })
  .strict()
  .superRefine((data, ctx) => {
    const serialized = JSON.stringify(data.properties ?? {});
    if (serialized.length > 2048) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "properties exceeds 2KB limit",
      });
    }
  })
  .refine(
    (data) => {
      const raw = data as Record<string, unknown>;
      return !forbiddenKeys.some((key) => key in raw);
    },
    { message: "forbidden recording fields detected" }
  );

export type ValidatedLearningEvent = z.infer<typeof learningEventSchema>;
