import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FinalCTA() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <h2 className="text-balance text-2xl font-bold tracking-tight md:text-3xl">
          지금 바로 나만의 맞춤 플랜을
          <br />
          무료로 받아보세요!
        </h2>
        <p className="mt-3 text-muted-foreground">
          1분 설문으로 AI가 분석한 식단 &middot; 운동 &middot; 식욕 관리 플랜을 확인해 보세요.
        </p>

        <Button
          asChild
          size="lg"
          className="mt-8 gap-2 rounded-full px-8 text-base font-semibold shadow-lg shadow-primary/25 transition-transform hover:scale-105"
        >
          <Link href="/survey">
            지금 시작하기
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
