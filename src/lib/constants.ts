export const BRAND = {
  name: "323",
  fullName: "323 by 이지은 다이어트",
  slogan: "3주 동안, 하루 20분, 3가지 변화",
  description: "160만 유튜버 이지은 코치의 AI 맞춤 건강 관리",
  coachName: "이지은",
  youtubeChannel: "이지은 다이어트",
  youtubeSubscribers: "160만",
} as const;

export const COLORS = {
  primary: "#FF6B35",
  primaryLight: "#FFF0E8",
  secondary: "#1B4965",
  secondaryLight: "#E8F4F8",
  accent: "#4ECDC4",
  success: "#2ECC71",
  warning: "#F39C12",
  error: "#E74C3C",
  textPrimary: "#1A1A1A",
  textSecondary: "#6B7280",
  background: "#FAFAFA",
  white: "#FFFFFF",
} as const;

export const SURVEY_CONFIG = {
  maxQuestions: 20,
  motivationInterval: 4,
  minCompletionForResult: 0.8,
} as const;

export const AI_CONFIG = {
  maxChatMessages: 50,
  maxProductRecommendations: 2,
  chatStreamTimeout: 30000,
} as const;
