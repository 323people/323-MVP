import { Utensils, Dumbbell, Heart, MessageCircle } from "lucide-react";

const features = [
  {
    icon: Utensils,
    title: "AI 맞춤 식단 추천",
    description:
      "체질, 목표, 식습관에 맞는 하루 식단을 끼니별로 구성해 드려요. 칼로리와 영양 균형까지 고려합니다.",
  },
  {
    icon: Dumbbell,
    title: "AI 맞춤 운동 루틴",
    description:
      "운동 경험과 목표에 맞는 주간 운동 플랜을 제공해요. 홈트레이닝에 최적화되어 있어요.",
  },
  {
    icon: Heart,
    title: "식욕 관리 코칭",
    description:
      "이지은 코치만의 차별점! 극단적인 제한이 아닌, 식욕의 근본 원인을 이해하고 관리하는 방법을 알려드려요.",
  },
  {
    icon: MessageCircle,
    title: "AI 코치 1:1 채팅",
    description:
      "추천 결과에 대해 궁금한 점을 AI 코치에게 바로 물어보세요. 개인화된 답변을 드립니다.",
  },
];

export default function FeatureShowcase() {
  return (
    <section className="bg-muted/50 py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            323이 특별한 이유
          </h2>
          <p className="mt-2 text-muted-foreground">
            3주 동안, 하루 20분, 3가지 변화를 만드는 AI 코칭
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex gap-4 rounded-2xl border bg-white p-6 transition-shadow hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold">{feature.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
