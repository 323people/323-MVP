"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Progress } from "@/components/ui/progress";

const loadingMessages = [
  "입력하신 정보를 분석하고 있어요...",
  "맞춤 식단을 구성하고 있어요...",
  "최적의 운동 루틴을 찾고 있어요...",
  "거의 다 됐어요!",
];

interface SurveyCompleteProps {
  isLoading: boolean;
  error?: string | null;
  onComplete?: () => void;
  onRetry?: () => void;
}

export default function SurveyComplete({
  isLoading,
  error,
  onComplete,
  onRetry,
}: SurveyCompleteProps) {
  const [messageIndex, setMessageIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const completedRef = useRef(false);

  useEffect(() => {
    if (!isLoading) return;

    const messageTimer = setInterval(() => {
      setMessageIndex((prev) =>
        prev < loadingMessages.length - 1 ? prev + 1 : prev
      );
    }, 2500);

    const progressTimer = setInterval(() => {
      setProgress((prev) => Math.min(prev + 2, 95));
    }, 200);

    return () => {
      clearInterval(messageTimer);
      clearInterval(progressTimer);
    };
  }, [isLoading]);

  useEffect(() => {
    if (!isLoading && !error && !completedRef.current) {
      completedRef.current = true;
      setProgress(100);
      const timeout = setTimeout(() => onComplete?.(), 500);
      return () => clearTimeout(timeout);
    }
  }, [isLoading, error, onComplete]);

  // Error state
  if (!isLoading && error) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-100">
          <span className="text-4xl">&#128533;</span>
        </div>
        <p className="mt-6 text-lg font-semibold">추천 생성에 실패했어요</p>
        <p className="mt-2 text-sm text-muted-foreground">{error}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="mt-6 rounded-full bg-primary px-6 py-2 text-sm font-medium text-white"
          >
            다시 시도하기
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="flex w-full max-w-sm flex-col items-center gap-8 text-center"
      >
        {/* Animated icon */}
        <motion.div
          animate={{ rotate: isLoading ? 360 : 0 }}
          transition={{ repeat: isLoading ? Infinity : 0, duration: 2, ease: "linear" }}
          className="flex h-20 w-20 items-center justify-center rounded-full gradient-primary"
        >
          <span className="text-4xl">&#9889;</span>
        </motion.div>

        {/* Message */}
        <AnimatePresence mode="wait">
          <motion.p
            key={messageIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-lg font-semibold"
          >
            {loadingMessages[messageIndex]}
          </motion.p>
        </AnimatePresence>

        {/* Progress */}
        <div className="w-full space-y-2">
          <Progress value={progress} className="h-3" />
          <p className="text-xs text-muted-foreground">{progress}%</p>
        </div>
      </motion.div>
    </div>
  );
}
