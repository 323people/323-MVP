"use client";

interface ProfileSummaryProps {
  bmi: number;
  bmiStatus: string;
  dailyCalories: number;
  bodyTypeComment: string;
}

export default function ProfileSummary({
  bmi,
  bmiStatus,
  dailyCalories,
  bodyTypeComment,
}: ProfileSummaryProps) {
  return (
    <div className="rounded-2xl border bg-gradient-to-br from-primary/5 to-white p-6">
      <h2 className="text-lg font-bold">당신의 건강 프로필</h2>

      <div className="mt-4 grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-2xl font-bold text-primary">{bmi}</p>
          <p className="text-xs text-muted-foreground">BMI ({bmiStatus})</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-primary">
            {dailyCalories.toLocaleString()}
          </p>
          <p className="text-xs text-muted-foreground">일일 권장 kcal</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-primary">323</p>
          <p className="text-xs text-muted-foreground">맞춤 플랜</p>
        </div>
      </div>

      <p className="mt-4 text-sm text-muted-foreground">{bodyTypeComment}</p>
    </div>
  );
}
