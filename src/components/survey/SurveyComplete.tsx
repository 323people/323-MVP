"use client";

import { useEffect, useState } from "react";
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
  onComplete?: () => void;
}

export default function SurveyComplete({
  isLoading,
  onComplete,
}: SurveyCompleteProps) {
  const [messageIndex, setMessageIndex] = useState(0);
  const [progress, setProgress] = useState(0);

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
    if (!isLoading && progress > 0) {
      setProgress(100);
      const timeout = setTimeout(() => onComplete?.(), 500);
      return () => clearTimeout(timeout);
    }
  }, [isLoading, progress, onComplete]);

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
