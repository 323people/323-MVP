export type ChatRole = "user" | "assistant" | "system";

export type ChatMessageUI = {
  id: string;
  role: ChatRole;
  content: string;
  isStreaming?: boolean;
  productRecommendation?: {
    productId: string;
    productName: string;
    productPrice: number | null;
    productDescription: string | null;
    productImageUrl: string | null;
    purchaseUrl: string | null;
  } | null;
  createdAt: string;
};

export type ChatContext = {
  surveyAnswers: Record<string, unknown>;
  recommendation: unknown;
  sessionId: string;
};
