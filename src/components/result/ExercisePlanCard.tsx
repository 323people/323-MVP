"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface Exercise {
  name: string;
  sets: number;
  reps: number | string;
  rest_seconds: number;
  difficulty: string;
  tip: string;
}

interface DayPlan {
  day: string;
  focus: string;
  duration_minutes: number;
  exercises: Exercise[];
}

interface ExercisePlanCardProps {
  weeklyPlan: DayPlan[];
  warmup?: string;
  cooldown?: string;
  weeklyTip?: string;
  progressionNote?: string;
}

const difficultyLabels: Record<string, { label: string; color: string }> = {
  beginner: { label: "쉬움", color: "text-green-600 bg-green-50" },
  intermediate: { label: "보통", color: "text-yellow-600 bg-yellow-50" },
  advanced: { label: "어려움", color: "text-red-600 bg-red-50" },
};

const dayEmojis: Record<string, string> = {
  월요일: "🏋️", 화요일: "🧘", 수요일: "💪", 목요일: "🚶",
  금요일: "🏋️", 토요일: "🧘", 일요일: "😴",
};

export default function ExercisePlanCard({
  weeklyPlan,
  warmup,
  cooldown,
  weeklyTip,
  progressionNote,
}: ExercisePlanCardProps) {
  const [selectedDay, setSelectedDay] = useState(0);

  const currentDay = weeklyPlan[selectedDay];

  return (
    <div className="space-y-4">
      {/* Weekly Calendar */}
      <div className="flex gap-1 overflow-x-auto rounded-xl bg-muted/50 p-2">
        {weeklyPlan.map((day, idx) => (
          <button
            key={day.day}
            onClick={() => setSelectedDay(idx)}
            className={cn(
              "flex min-w-[4rem] flex-col items-center gap-1 rounded-lg px-3 py-2 text-xs transition-colors",
              selectedDay === idx
                ? "bg-primary text-white shadow-sm"
                : "hover:bg-white"
            )}
          >
            <span className="text-base">{dayEmojis[day.day] || "💪"}</span>
            <span className="font-medium">{day.day.slice(0, 1)}</span>
          </button>
        ))}
      </div>

      {/* Selected Day Detail */}
      {currentDay && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold">{currentDay.day}</h3>
              <p className="text-sm text-muted-foreground">{currentDay.focus}</p>
            </div>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              {currentDay.duration_minutes}분
            </span>
          </div>

          {/* Warmup */}
          {warmup && (
            <div className="rounded-lg bg-orange-50/50 px-4 py-2 text-xs text-muted-foreground">
              🔥 <span className="font-medium">워밍업:</span> {warmup}
            </div>
          )}

          {/* Exercises */}
          <div className="space-y-2">
            {currentDay.exercises.map((ex, idx) => {
              const diff = difficultyLabels[ex.difficulty] || difficultyLabels.beginner;
              return (
                <div key={idx} className="rounded-xl border bg-white p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">
                      {idx + 1}. {ex.name}
                    </p>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-medium",
                        diff.color
                      )}
                    >
                      {diff.label}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {ex.sets}세트 x {ex.reps}
                    {typeof ex.reps === "number" ? "회" : ""} | 휴식{" "}
                    {ex.rest_seconds}초
                  </p>
                  {ex.tip && (
                    <p className="mt-2 text-xs text-primary">💡 {ex.tip}</p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Cooldown */}
          {cooldown && (
            <div className="rounded-lg bg-blue-50/50 px-4 py-2 text-xs text-muted-foreground">
              ❄️ <span className="font-medium">쿨다운:</span> {cooldown}
            </div>
          )}
        </div>
      )}

      {/* Tips */}
      {weeklyTip && (
        <div className="rounded-xl border border-purple-100 bg-purple-50/50 p-4">
          <p className="text-sm font-medium">💡 이번 주 팁</p>
          <p className="mt-1 text-xs text-muted-foreground">{weeklyTip}</p>
        </div>
      )}

      {progressionNote && (
        <div className="rounded-xl border border-green-100 bg-green-50/50 p-4">
          <p className="text-sm font-medium">📈 레벨업 가이드</p>
          <p className="mt-1 text-xs text-muted-foreground">{progressionNote}</p>
        </div>
      )}
    </div>
  );
}
