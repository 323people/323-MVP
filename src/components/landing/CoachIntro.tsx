import { BRAND } from "@/lib/constants";
import { Youtube } from "lucide-react";

export default function CoachIntro() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4">
        <div className="flex flex-col items-center gap-8 md:flex-row md:gap-12">
          {/* Coach Avatar Placeholder */}
          <div className="flex h-48 w-48 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/5 md:h-56 md:w-56">
            <span className="text-5xl font-extrabold text-primary/40">JE</span>
          </div>

          {/* Coach Info */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              {BRAND.coachName} 코치
            </h2>
            <p className="mt-1 text-sm font-medium text-primary">
              {BRAND.youtubeChannel} | {BRAND.youtubeSubscribers} 구독자
            </p>

            <blockquote className="mt-6 border-l-4 border-primary/30 pl-4 text-base italic leading-relaxed text-muted-foreground md:text-lg">
              &ldquo;극단적인 식이 제한이 아니라,
              <br />
              식욕의 근본 원인을 이해하고
              <br />
              일상의 밸런스를 잡는 것이
              <br />
              진정한 다이어트입니다.&rdquo;
            </blockquote>

            <div className="mt-6 flex items-center justify-center gap-3 md:justify-start">
              <div className="flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600">
                <Youtube className="h-4 w-4" />
                YouTube
              </div>
              <span className="text-xs text-muted-foreground">
                루틴 스터디 &middot; 루틴 플러스 운영
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
