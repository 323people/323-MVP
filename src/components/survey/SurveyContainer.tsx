"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSurveyStore } from "@/stores/surveyStore";
import { generateSessionId } from "@/lib/utils";
import type { SurveyStep } from "@/types/survey";
import SurveyProgress from "./SurveyProgress";
import SurveyQuestion from "./SurveyQuestion";
import MotivationCard from "./MotivationCard";
import SurveyComplete from "./SurveyComplete";

interface SurveyContainerProps {
  questions: SurveyStep[];
}

export default function SurveyContainer({ questions }: SurveyContainerProps) {
  const router = useRouter();
  const [showMotivation, setShowMotivation] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  const {
    currentStep,
    answers,
    sessionId,
    isComplete,
    isLoading,
    error,
    setAnswer,
    nextStep,
    prevStep,
    setTotalSteps,
    setSessionId,
    setComplete,
    setLoading,
    setRecommendationId,
    setRecommendationContent,
    setError,
  } = useSurveyStore();

  // Initialize on first render
  if (!sessionId) {
    setSessionId(generateSessionId());
  }
  if (questions.length > 0 && useSurveyStore.getState().totalSteps === 0) {
    setTotalSteps(questions.length);
  }

  const currentQuestion = questions[currentStep];
  const currentAnswer = currentQuestion
    ? answers[currentQuestion.questionId]
    : undefined;

  const canGoNext = (() => {
    if (!currentQuestion) return false;
    if (!currentQuestion.isRequired) return true;
    if (currentAnswer === undefined || currentAnswer === null) return false;
    if (Array.isArray(currentAnswer) && currentAnswer.length === 0) return false;
    if (currentAnswer === "") return false;
    return true;
  })();

  const isLastStep = currentStep === questions.length - 1;

  const handleNext = useCallback(async () => {
    if (!canGoNext) return;

    // Check if there's a motivation message for this question
    if (currentQuestion?.motivationMessage && !showMotivation) {
      setShowMotivation(true);
      return;
    }
    setShowMotivation(false);

    if (isLastStep) {
      // Submit survey
      setLoading(true);
      setComplete(true);

      try {
        // 1. Save survey
        const surveyRes = await fetch("/api/survey", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId, answers }),
        });

        if (surveyRes.ok) {
          const surveyData = await surveyRes.json();

          // 2. Generate AI recommendation
          const recRes = await fetch("/api/ai/recommend", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              responseId: surveyData.responseId,
              answers,
            }),
          });

          if (recRes.ok) {
            const recData = await recRes.json();
            setRecommendationId(recData.recommendationId ?? null);
            setRecommendationContent(recData.content ?? null);
          } else {
            setError("AI 추천 생성에 실패했습니다. 잠시 후 다시 시도해 주세요.");
          }
        } else {
          setError("설문 저장에 실패했습니다.");
        }
      } catch {
        setError("네트워크 오류가 발생했습니다.");
      } finally {
        setLoading(false);
      }
    } else {
      nextStep();
    }
  }, [
    canGoNext,
    currentQuestion,
    showMotivation,
    isLastStep,
    sessionId,
    answers,
    setLoading,
    setComplete,
    setRecommendationId,
    setRecommendationContent,
    setError,
    nextStep,
  ]);

  const handleComplete = useCallback(() => {
    router.push("/result");
  }, [router]);

  // Intro screen
  if (showIntro) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <span className="text-4xl">&#128075;</span>
        </div>
        <h1 className="mt-6 text-2xl font-bold">
          323 AI 코치가
          <br />
          맞춤 플랜을 찾아드릴게요!
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          약 1~2분이면 완료됩니다
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          입력하신 정보는 맞춤 추천에만 사용돼요
        </p>
        <Button
          size="lg"
          className="mt-8 gap-2 rounded-full px-8"
          onClick={() => setShowIntro(false)}
        >
          시작하기
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  // Complete / Loading screen
  if (isComplete) {
    return (
      <SurveyComplete
        isLoading={isLoading}
        error={error}
        onComplete={handleComplete}
        onRetry={() => {
          setError(null);
          setComplete(false);
          setLoading(false);
        }}
      />
    );
  }

  if (!currentQuestion) return null;

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col px-4 py-6">
      {/* Progress */}
      <SurveyProgress
        current={currentStep + 1}
        total={questions.length}
        categoryName={currentQuestion.categoryName}
      />

      {/* Content */}
      <div className="flex flex-1 flex-col justify-center py-8">
        <AnimatePresence mode="wait">
          {showMotivation && currentQuestion.motivationMessage ? (
            <MotivationCard
              key="motivation"
              message={currentQuestion.motivationMessage}
              onContinue={() => {
                setShowMotivation(false);
                if (isLastStep) {
                  // trigger submit directly
                  handleNext();
                } else {
                  nextStep();
                }
              }}
            />
          ) : (
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.2 }}
            >
              <SurveyQuestion
                question={currentQuestion}
                value={currentAnswer}
                onChange={(val) => setAnswer(currentQuestion.questionId, val)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      {!showMotivation && (
        <div className="flex items-center justify-between gap-4 pb-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={prevStep}
            disabled={currentStep === 0}
            className="gap-1"
          >
            <ArrowLeft className="h-4 w-4" />
            이전
          </Button>

          <Button
            size="sm"
            onClick={handleNext}
            disabled={!canGoNext}
            className="gap-1 rounded-full px-6"
          >
            {isLastStep ? "결과 보기" : "다음"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
