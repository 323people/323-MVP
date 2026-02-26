import { ClipboardList, Brain, Dumbbell } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    step: "01",
    title: "1분 설문",
    description: "간단한 질문에 답하면 AI가 당신의 상태를 파악해요.",
  },
  {
    icon: Brain,
    step: "02",
    title: "AI 맞춤 분석",
    description: "체형, 목표, 라이프스타일을 종합 분석하여 최적의 플랜을 만들어요.",
  },
  {
    icon: Dumbbell,
    step: "03",
    title: "나만의 플랜",
    description: "식단, 운동, 식욕 관리까지 맞춤 코칭을 받아보세요.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            이렇게 진행돼요
          </h2>
          <p className="mt-2 text-muted-foreground">
            딱 3단계로 나만의 맞춤 플랜을 받아보세요
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((item) => (
            <div
              key={item.step}
              className="relative flex flex-col items-center rounded-2xl border bg-card p-6 text-center transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <item.icon className="h-7 w-7 text-primary" />
              </div>
              <span className="mb-1 text-xs font-semibold uppercase tracking-widest text-primary">
                Step {item.step}
              </span>
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
