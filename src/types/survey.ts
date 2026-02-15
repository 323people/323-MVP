export type SurveyStep = {
  questionId: string;
  questionText: string;
  questionType: string;
  options: unknown;
  isRequired: boolean;
  categoryName: string;
  motivationMessage: string | null;
  condition: { question_id: string; expected_value: string | string[] } | null;
};

export type SurveyAnswers = Record<string, unknown>;

export type SurveyProgress = {
  current: number;
  total: number;
  percentage: number;
};
