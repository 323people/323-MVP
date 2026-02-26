"use client";

import { Progress } from "@/components/ui/progress";

interface SurveyProgressProps {
  current: number;
  total: number;
  categoryName: string;
}

export default function SurveyProgress({
  current,
  total,
  categoryName,
}: SurveyProgressProps) {
  const percentage = total > 0 ? Math.round((current / total) * 100) : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-primary">{categoryName}</span>
        <span className="text-muted-foreground">
          {current}/{total}
        </span>
      </div>
      <Progress value={percentage} className="h-2" />
    </div>
  );
}
