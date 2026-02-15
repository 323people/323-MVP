export type Profile = {
  id: string;
  email: string | null;
  nickname: string | null;
  avatar_url: string | null;
  role: "user" | "admin";
  created_at: string;
  updated_at: string;
};

export type SurveyCategory = {
  id: string;
  name: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
};

export type SurveyQuestion = {
  id: string;
  category_id: string;
  question_text: string;
  question_type: "single_select" | "multi_select" | "number_input" | "text_input" | "body_select" | "slider";
  options: QuestionOption[] | NumberInputOptions | null;
  is_required: boolean;
  display_order: number;
  condition: QuestionCondition | null;
  motivation_message: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type QuestionOption = {
  label: string;
  value: string;
  icon?: string;
  description?: string;
};

export type NumberInputOptions = {
  min: number;
  max: number;
  unit: string;
  placeholder?: string;
};

export type QuestionCondition = {
  question_id: string;
  expected_value: string | string[];
};

export type SurveyResponse = {
  id: string;
  user_id: string | null;
  session_id: string;
  completed_at: string | null;
  created_at: string;
};

export type SurveyAnswer = {
  id: string;
  response_id: string;
  question_id: string;
  answer: unknown;
  created_at: string;
};

export type AIRecommendation = {
  id: string;
  user_id: string | null;
  response_id: string;
  recommendation_type: "diet" | "exercise" | "combined";
  content: DietRecommendation | ExerciseRecommendation | CombinedRecommendation;
  raw_ai_response: string | null;
  model_used: string | null;
  tokens_used: number | null;
  created_at: string;
};

export type DietRecommendation = {
  daily_calories: number;
  meals: MealItem[];
  hydration_tip: string;
  appetite_management_tip: string;
  weekly_variation_notes: string;
};

export type MealItem = {
  time: string;
  menu: string;
  calories: number;
  description: string;
};

export type ExerciseRecommendation = {
  weekly_plan: DayPlan[];
  warmup: { duration_minutes: number; exercises: string[] };
  cooldown: { duration_minutes: number; exercises: string[] };
  weekly_tip: string;
  progression_note: string;
};

export type DayPlan = {
  day: string;
  focus: string;
  duration_minutes: number;
  exercises: ExerciseItem[];
};

export type ExerciseItem = {
  name: string;
  sets: number;
  reps: string;
  rest_seconds: number;
  difficulty: string;
  tip: string;
};

export type CombinedRecommendation = {
  diet: DietRecommendation;
  exercise: ExerciseRecommendation;
  profile_summary: {
    body_type: string;
    comment: string;
    bmi: number;
    daily_calories: number;
    weight_loss_rate: string;
  };
};

export type ChatSession = {
  id: string;
  user_id: string | null;
  recommendation_id: string | null;
  session_id: string;
  status: "active" | "closed";
  created_at: string;
  updated_at: string;
};

export type ChatMessage = {
  id: string;
  chat_session_id: string;
  role: "user" | "assistant" | "system";
  content: string;
  metadata: Record<string, unknown> | null;
  created_at: string;
};

export type Product = {
  id: string;
  name: string;
  description: string | null;
  price: number | null;
  image_url: string | null;
  purchase_url: string | null;
  category: string | null;
  tags: string[] | null;
  recommendation_keywords: string[] | null;
  is_active: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
};

export type SystemPrompt = {
  id: string;
  name: string;
  prompt_text: string;
  description: string | null;
  is_active: boolean;
  version: number;
  created_at: string;
  updated_at: string;
};

export type ProductRecommendationRule = {
  id: string;
  name: string;
  condition: Record<string, unknown>;
  product_id: string;
  priority: number;
  recommendation_message: string | null;
  is_active: boolean;
  created_at: string;
};

export type PromptVersion = {
  id: string;
  prompt_id: string;
  version: number;
  prompt_text: string;
  changed_by: string | null;
  change_note: string | null;
  created_at: string;
};

export type AnalyticsEvent = {
  id: string;
  event_type: string;
  user_id: string | null;
  session_id: string | null;
  metadata: Record<string, unknown> | null;
  created_at: string;
};
