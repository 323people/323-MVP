import { z } from "zod";

export const surveyAnswerSchema = z.object({
  sessionId: z.string().min(1),
  answers: z.record(z.string(), z.unknown()),
});

export const chatMessageSchema = z.object({
  message: z.string().min(1).max(2000),
  sessionId: z.string().min(1),
  chatSessionId: z.string().optional(),
});

export const productSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.string().optional(),
  price: z.number().min(0).optional(),
  image_url: z.string().url().optional().or(z.literal("")),
  purchase_url: z.string().url().optional().or(z.literal("")),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
  recommendation_keywords: z.array(z.string()).optional(),
  is_active: z.boolean().default(true),
  display_order: z.number().default(0),
});

export const surveyQuestionSchema = z.object({
  category_id: z.string().uuid(),
  question_text: z.string().min(1),
  question_type: z.enum(["single_select", "multi_select", "number_input", "text_input", "body_select", "slider"]),
  options: z.unknown(),
  is_required: z.boolean().default(true),
  display_order: z.number().default(0),
  condition: z.unknown().optional(),
  motivation_message: z.string().optional(),
  is_active: z.boolean().default(true),
});

export const systemPromptSchema = z.object({
  name: z.string().min(1),
  prompt_text: z.string().min(1),
  description: z.string().optional(),
  is_active: z.boolean().default(true),
});

export type SurveyAnswerInput = z.infer<typeof surveyAnswerSchema>;
export type ChatMessageInput = z.infer<typeof chatMessageSchema>;
export type ProductInput = z.infer<typeof productSchema>;
export type SurveyQuestionInput = z.infer<typeof surveyQuestionSchema>;
export type SystemPromptInput = z.infer<typeof systemPromptSchema>;
