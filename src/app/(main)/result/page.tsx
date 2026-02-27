"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSurveyStore } from "@/stores/surveyStore";
import ResultContainer from "@/components/result/ResultContainer";

export default function ResultPage() {
  const router = useRouter();
  const { recommendationId, recommendationContent, isComplete } = useSurveyStore();
  const [content, setContent] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isComplete) {
      router.replace("/survey");
      return;
    }

    // Use stored content first (available immediately after AI call)
    if (recommendationContent) {
      setContent(recommendationContent);
      setLoading(false);
      return;
    }

    // Fallback: fetch from DB if we have an ID but no cached content
    if (recommendationId) {
      async function fetchResult() {
        try {
          const res = await fetch(`/api/ai/result?id=${recommendationId}`);
          if (!res.ok) throw new Error("결과를 불러올 수 없습니다.");
          const data = await res.json();
          setContent(data.content);
        } catch (err) {
          setError(err instanceof Error ? err.message : "에러가 발생했습니다.");
        } finally {
          setLoading(false);
        }
      }
      fetchResult();
      return;
    }

    // No content and no ID - redirect
    router.replace("/survey");
  }, [recommendationId, recommendationContent, isComplete, router]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="mt-4 text-sm text-muted-foreground">결과를 불러오는 중...</p>
        </div>
      </div>
    );
  }

  if (error || !content) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4 text-center">
        <div>
          <p className="text-lg font-semibold">결과를 불러올 수 없어요</p>
          <p className="mt-2 text-sm text-muted-foreground">{error}</p>
          <button
            onClick={() => router.push("/survey")}
            className="mt-4 rounded-full bg-primary px-6 py-2 text-sm font-medium text-white"
          >
            설문 다시 하기
          </button>
        </div>
      </div>
    );
  }

  return <ResultContainer content={content as Parameters<typeof ResultContainer>[0]["content"]} />;
}
