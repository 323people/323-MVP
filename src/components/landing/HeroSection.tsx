"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BRAND } from "@/lib/constants";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden gradient-hero">
      <div className="mx-auto max-w-5xl px-4 pb-16 pt-12 md:pb-24 md:pt-20">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
            {BRAND.youtubeSubscribers} 구독자가 선택한 코치
          </div>

          {/* Headline */}
          <h1 className="text-balance text-3xl font-extrabold leading-tight tracking-tight text-foreground md:text-5xl md:leading-tight">
            당신에게 딱 맞는
            <br />
            <span className="text-primary">식단과 운동</span>
            ,
            <br />
            AI가 30초 만에 찾아드려요
          </h1>

          {/* Sub text */}
          <p className="mt-4 max-w-md text-balance text-base text-muted-foreground md:text-lg">
            {BRAND.coachName} 코치의 노하우를 담은 AI가
            <br className="hidden md:inline" />
            {" "}나만의 맞춤 플랜을 설계해 드립니다.
          </p>

          {/* CTA */}
          <Button
            asChild
            size="lg"
            className="mt-8 gap-2 rounded-full px-8 text-base font-semibold shadow-lg shadow-primary/25 transition-transform hover:scale-105"
          >
            <Link href="/survey">
              무료로 시작하기
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>

          <p className="mt-3 text-xs text-muted-foreground">
            1분이면 나만의 맞춤 플랜 완성
          </p>

          {/* Trust badges */}
          <div className="mt-10 flex items-center gap-6 text-center md:gap-10">
            <div>
              <p className="text-2xl font-bold text-foreground md:text-3xl">160만+</p>
              <p className="text-xs text-muted-foreground">유튜브 구독자</p>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <p className="text-2xl font-bold text-foreground md:text-3xl">10만+</p>
              <p className="text-xs text-muted-foreground">등록 회원</p>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <p className="text-2xl font-bold text-foreground md:text-3xl">4.9</p>
              <p className="text-xs text-muted-foreground">평균 만족도</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
