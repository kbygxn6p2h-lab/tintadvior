import { z } from "zod";

export const questionnaireResponseSchema = z.object({
  state: z.string().min(1, "Please select your state"),
  primaryGoals: z.array(z.enum(["privacy", "heat", "uv", "glare", "appearance"])).min(1, "Please select at least one goal"),
  privacyLevel: z.number().min(1).max(10),
  heatReduction: z.number().min(1).max(10),
  uvProtection: z.number().min(1).max(10),
  glareReduction: z.number().min(1).max(10),
  windowTypes: z.array(z.enum(["front-side", "rear-side", "rear", "windshield"])).min(1, "Please select at least one window type"),
});

export type QuestionnaireResponse = z.infer<typeof questionnaireResponseSchema>;

export const windowRecommendationSchema = z.object({
  windowType: z.enum(["front-side", "rear-side", "rear", "windshield"]),
  percentage: z.number(),
  vlt: z.number(),
  legalStatus: z.enum(["legal", "warning", "illegal"]),
  legalLimit: z.number().nullable(),
  description: z.string(),
});

export const tintRecommendationSchema = z.object({
  recommendations: z.array(windowRecommendationSchema),
  reasoning: z.object({
    privacy: z.number(),
    heat: z.number(),
    uv: z.number(),
    glare: z.number(),
  }),
  primaryGoals: z.array(z.string()),
});

export type WindowRecommendation = z.infer<typeof windowRecommendationSchema>;
export type TintRecommendation = z.infer<typeof tintRecommendationSchema>;
