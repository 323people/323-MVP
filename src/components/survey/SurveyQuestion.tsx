"use client";

import type { SurveyStep } from "@/types/survey";
import SingleSelectCard from "./SingleSelectCard";
import MultiSelectCard from "./MultiSelectCard";
import NumberInputField from "./NumberInputField";

interface SurveyQuestionProps {
  question: SurveyStep;
  value: unknown;
  onChange: (value: unknown) => void;
}

export default function SurveyQuestion({
  question,
  value,
  onChange,
}: SurveyQuestionProps) {
  const renderInput = () => {
    switch (question.questionType) {
      case "single_select":
        return (
          <SingleSelectCard
            options={question.options as { label: string; value: string; icon?: string }[]}
            value={value as string | undefined}
            onChange={onChange}
          />
        );

      case "multi_select":
        return (
          <MultiSelectCard
            options={question.options as { label: string; value: string; icon?: string }[]}
            value={value as string[] | undefined}
            onChange={onChange}
            maxSelect={
              question.questionText.includes("최대 3개") ? 3 : undefined
            }
          />
        );

      case "number_input":
        return (
          <NumberInputField
            options={question.options as { min: number; max: number; unit: string }}
            value={value as number | undefined}
            onChange={onChange}
          />
        );

      default:
        return <p className="text-sm text-muted-foreground">지원하지 않는 질문 유형입니다.</p>;
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-balance text-xl font-bold leading-snug">
        {question.questionText}
      </h2>
      {renderInput()}
    </div>
  );
}
