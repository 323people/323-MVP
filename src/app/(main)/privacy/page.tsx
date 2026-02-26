import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "개인정보처리방침",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-2xl font-bold">개인정보처리방침</h1>

      {/* TODO: 이지은님 팀에서 법무 확인 후 아래 내용을 실제 방침으로 교체해 주세요 */}

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">
            1. 수집하는 개인정보 항목
          </h2>
          <p>
            회사는 서비스 제공을 위해 다음과 같은 개인정보를 수집합니다.
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>필수: 이메일 주소, 닉네임</li>
            <li>선택: 성별, 연령대, 신체 정보(키, 체중), 운동 경험</li>
            <li>자동 수집: 접속 로그, 쿠키, 서비스 이용 기록</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">
            2. 개인정보의 수집 및 이용 목적
          </h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>AI 맞춤 식단 및 운동 추천 서비스 제공</li>
            <li>회원 관리 및 본인 확인</li>
            <li>서비스 개선 및 통계 분석</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">
            3. 개인정보의 보유 및 이용 기간
          </h2>
          <p>
            회원 탈퇴 시 즉시 파기합니다. 단, 관련 법령에 의해 보존이 필요한 경우
            해당 기간 동안 보관합니다.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">
            4. 개인정보의 제3자 제공
          </h2>
          <p>
            회사는 이용자의 개인정보를 원칙적으로 제3자에게 제공하지 않습니다.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-semibold text-foreground">
            5. 개인정보의 안전성 확보 조치
          </h2>
          <p>
            회사는 개인정보 보호를 위해 데이터 암호화, 접근 통제 등의 기술적
            조치를 취하고 있습니다.
          </p>
        </section>

        <p className="mt-8 text-xs text-muted-foreground">
          본 방침은 2026년 1월 1일부터 시행됩니다.
        </p>
      </div>
    </div>
  );
}
