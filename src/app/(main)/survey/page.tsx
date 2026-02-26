import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import type { SurveyStep } from "@/types/survey";
import SurveyContainer from "@/components/survey/SurveyContainer";

export const metadata: Metadata = {
  title: "맞춤 설문",
  description: "1분 설문으로 AI가 분석한 나만의 식단과 운동 플랜을 받아보세요.",
};

async function getQuestions(): Promise<SurveyStep[]> {
  const supabase = await createClient();

  const { data: questions, error } = await supabase
    .from("survey_questions")
    .select(
      `
      id,
      question_text,
      question_type,
      options,
      is_required,
      display_order,
      motivation_message,
      condition,
      survey_categories!inner(name)
    `
    )
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  if (error || !questions) {
    console.error("Failed to fetch survey questions:", error);
    return [];
  }

  return questions.map((q) => ({
    questionId: q.id,
    questionText: q.question_text,
    questionType: q.question_type,
    options: q.options,
    isRequired: q.is_required,
    categoryName: (q.survey_categories as unknown as { name: string }).name,
    motivationMessage: q.motivation_message,
    condition: q.condition as SurveyStep["condition"],
  }));
}

export default async function SurveyPage() {
  const questions = await getQuestions();

  if (questions.length === 0) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4 text-center">
        <div>
          <p className="text-lg font-semibold">설문을 불러올 수 없어요</p>
          <p className="mt-2 text-sm text-muted-foreground">
            잠시 후 다시 시도해 주세요.
          </p>
        </div>
      </div>
    );
  }

  return <SurveyContainer questions={questions} />;
}
