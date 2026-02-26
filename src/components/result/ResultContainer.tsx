"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Utensils, Dumbbell, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import ProfileSummary from "./ProfileSummary";
import DietPlanCard from "./DietPlanCard";
import ExercisePlanCard from "./ExercisePlanCard";

interface ResultContainerProps {
  content: {
    diet: {
      daily_calories: number;
      meals: { time: string; menu: string; calories: number; description: string }[];
      hydration_tip?: string;
      appetite_management_tip?: string;
      weekly_variation_notes?: string;
    };
    exercise: {
      weekly_plan: {
        day: string;
        focus: string;
        duration_minutes: number;
        exercises: {
          name: string;
          sets: number;
          reps: number | string;
          rest_seconds: number;
          difficulty: string;
          tip: string;
        }[];
      }[];
      warmup?: string;
      cooldown?: string;
      weekly_tip?: string;
      progression_note?: string;
    };
    profile_summary: {
      bmi: number;
      bmi_status: string;
      daily_calories: number;
      body_type_comment: string;
    };
  };
}

const tabs = [
  { id: "diet", label: "식단", icon: Utensils },
  { id: "exercise", label: "운동", icon: Dumbbell },
  { id: "coaching", label: "코칭", icon: Lightbulb },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function ResultContainer({ content }: ResultContainerProps) {
  const [activeTab, setActiveTab] = useState<TabId>("diet");
  const { diet, exercise, profile_summary } = content;

  return (
    <div className="mx-auto max-w-lg space-y-6 px-4 py-6">
      {/* Header */}
      <div className="text-center">
        <p className="text-3xl">🎉</p>
        <h1 className="mt-2 text-xl font-bold">분석 완료!</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          나만을 위한 맞춤 플랜이 완성됐어요
        </p>
      </div>

      {/* Profile Summary */}
      <ProfileSummary
        bmi={profile_summary.bmi}
        bmiStatus={profile_summary.bmi_status}
        dailyCalories={profile_summary.daily_calories}
        bodyTypeComment={profile_summary.body_type_comment}
      />

      {/* Tabs */}
      <div className="flex rounded-xl bg-muted/50 p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
              activeTab === tab.id
                ? "bg-white text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "diet" && (
        <DietPlanCard
          dailyCalories={diet.daily_calories}
          meals={diet.meals || []}
          hydrationTip={diet.hydration_tip}
          appetiteTip={diet.appetite_management_tip}
          weeklyNote={diet.weekly_variation_notes}
        />
      )}

      {activeTab === "exercise" && (
        <ExercisePlanCard
          weeklyPlan={exercise.weekly_plan || []}
          warmup={exercise.warmup}
          cooldown={exercise.cooldown}
          weeklyTip={exercise.weekly_tip}
          progressionNote={exercise.progression_note}
        />
      )}

      {activeTab === "coaching" && (
        <div className="space-y-4">
          <div className="rounded-xl border bg-white p-5">
            <h3 className="font-bold">이지은 코치의 맞춤 조언</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {profile_summary.body_type_comment}
            </p>
          </div>

          {diet.appetite_management_tip && (
            <div className="rounded-xl border border-orange-100 bg-orange-50/50 p-5">
              <h3 className="font-bold">🍽️ 식욕 관리</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {diet.appetite_management_tip}
              </p>
            </div>
          )}

          {diet.hydration_tip && (
            <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-5">
              <h3 className="font-bold">💧 수분 섭취</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {diet.hydration_tip}
              </p>
            </div>
          )}

          {exercise.weekly_tip && (
            <div className="rounded-xl border border-purple-100 bg-purple-50/50 p-5">
              <h3 className="font-bold">💡 이번 주 운동 팁</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {exercise.weekly_tip}
              </p>
            </div>
          )}
        </div>
      )}

      {/* CTA */}
      <div className="rounded-2xl border bg-gradient-to-r from-primary/5 to-primary/10 p-6 text-center">
        <p className="text-sm text-muted-foreground">
          더 자세한 상담이 필요하신가요?
        </p>
        <Button
          asChild
          className="mt-3 gap-2 rounded-full px-6"
          size="lg"
        >
          <Link href="/chat">
            323 코치와 상담하기
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
        <p className="mt-2 text-xs text-muted-foreground">
          AI 코치가 식단 대체, 운동 조절 등 1:1로 도와드려요
        </p>
      </div>
    </div>
  );
}
