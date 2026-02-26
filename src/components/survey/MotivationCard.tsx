"use client";

import { motion } from "framer-motion";

interface MotivationCardProps {
  message: string;
  onContinue: () => void;
}

export default function MotivationCard({
  message,
  onContinue,
}: MotivationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center gap-6 py-8 text-center"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
        <span className="text-3xl">&#128170;</span>
      </div>
      <p className="max-w-xs text-balance text-base font-medium leading-relaxed text-foreground">
        {message}
      </p>
      <button
        onClick={onContinue}
        className="rounded-full bg-primary px-8 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105"
      >
        계속하기
      </button>
    </motion.div>
  );
}
