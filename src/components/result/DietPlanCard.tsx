"use client";

interface Meal {
  time: string;
  menu: string;
  calories: number;
  description: string;
}

interface DietPlanCardProps {
  dailyCalories: number;
  meals: Meal[];
  hydrationTip?: string;
  appetiteTip?: string;
  weeklyNote?: string;
}

const mealIcons: Record<string, string> = {
  "07": "🌅", "08": "🌅",
  "12": "☀️", "13": "☀️",
  "18": "🌙", "19": "🌙",
};

function getMealIcon(time: string): string {
  const hour = time.split(":")[0];
  return mealIcons[hour] || "🍎";
}

export default function DietPlanCard({
  dailyCalories,
  meals,
  hydrationTip,
  appetiteTip,
  weeklyNote,
}: DietPlanCardProps) {
  return (
    <div className="space-y-4">
      {/* Daily Calories */}
      <div className="rounded-xl bg-primary/5 px-4 py-3 text-center">
        <p className="text-sm text-muted-foreground">하루 권장 칼로리</p>
        <p className="text-2xl font-bold text-primary">
          {dailyCalories.toLocaleString()} kcal
        </p>
      </div>

      {/* Meals */}
      <div className="space-y-3">
        {meals.map((meal, idx) => (
          <div
            key={idx}
            className="rounded-xl border bg-white p-4 transition-shadow hover:shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl">{getMealIcon(meal.time)}</span>
                <span className="text-xs font-medium text-muted-foreground">
                  {meal.time}
                </span>
              </div>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                {meal.calories} kcal
              </span>
            </div>
            <p className="mt-2 font-medium">{meal.menu}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {meal.description}
            </p>
          </div>
        ))}
      </div>

      {/* Tips */}
      {hydrationTip && (
        <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4">
          <p className="text-sm font-medium">💧 수분 섭취 팁</p>
          <p className="mt-1 text-xs text-muted-foreground">{hydrationTip}</p>
        </div>
      )}

      {appetiteTip && (
        <div className="rounded-xl border border-orange-100 bg-orange-50/50 p-4">
          <p className="text-sm font-medium">🍽️ 식욕 관리 팁</p>
          <p className="mt-1 text-xs text-muted-foreground">{appetiteTip}</p>
        </div>
      )}

      {weeklyNote && (
        <div className="rounded-xl border border-green-100 bg-green-50/50 p-4">
          <p className="text-sm font-medium">📅 주간 팁</p>
          <p className="mt-1 text-xs text-muted-foreground">{weeklyNote}</p>
        </div>
      )}
    </div>
  );
}
