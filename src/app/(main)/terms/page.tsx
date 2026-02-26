import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "이용약관",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-2xl font-bold">이용약관</h1>

      {/* TODO: 이지은님 팀에서 법무 확인 후 아래 내용을 실제 약관으로 교체해 주세요 */}

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">
            제1조 (목적)
          </h2>
          <p>
            이 약관은 323 by 이지은 다이어트(이하 &ldquo;회사&rdquo;)가 제공하는
            AI 맞춤 건강 관리 서비스(이하 &ldquo;서비스&rdquo;)의 이용 조건과
            절차에 관한 사항을 규정합니다.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">
            제2조 (서비스의 내용)
          </h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>AI 기반 맞춤 식단 추천</li>
            <li>AI 기반 맞춤 운동 루틴 추천</li>
            <li>AI 코치 채팅 상담</li>
            <li>건강 관리 프로그램 안내 및 연결</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">
            제3조 (회원 가입 및 탈퇴)
          </h2>
          <p>
            서비스는 비회원도 일부 기능을 이용할 수 있으며, 회원 가입 시 더 많은
            기능을 이용할 수 있습니다. 회원은 언제든지 탈퇴할 수 있습니다.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">
            제4조 (면책 조항)
          </h2>
          <p>
            본 서비스에서 제공하는 식단 및 운동 추천은 일반적인 건강 정보로서,
            의학적 진단이나 치료를 대체하지 않습니다. 건강 상태에 관한 구체적인
            문제는 반드시 전문 의료기관에 상담하시기 바랍니다.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">
            제5조 (지적재산권)
          </h2>
          <p>
            서비스에서 제공되는 콘텐츠에 대한 저작권 및 지적재산권은 회사에
            귀속됩니다.
          </p>
        </section>

        <p className="mt-8 text-xs text-muted-foreground">
          본 약관은 2026년 1월 1일부터 시행됩니다.
        </p>
      </div>
    </div>
  );
}
