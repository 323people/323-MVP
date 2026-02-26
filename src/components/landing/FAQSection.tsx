"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "정말 무료인가요?",
    answer:
      "네! AI 맞춤 식단과 운동 추천, 그리고 AI 코치와의 채팅 상담까지 모두 무료로 이용하실 수 있어요. 더 심화된 프로그램(루틴 스터디, 루틴 플러스)은 별도로 안내해 드립니다.",
  },
  {
    question: "AI가 추천한 식단이 믿을 만한가요?",
    answer:
      "160만 구독자가 검증한 이지은 코치의 식단 노하우를 AI가 학습하여 추천합니다. 극단적인 제한이 아닌, 균형 잡힌 식단을 기반으로 개인의 체질과 목표에 맞춰 구성해요.",
  },
  {
    question: "운동 초보자도 괜찮을까요?",
    answer:
      "물론이에요! 설문에서 운동 경험을 체크하면, 초보자에게 맞는 강도와 종류로 플랜이 구성됩니다. 홈트레이닝 위주라 장비 없이도 시작할 수 있어요.",
  },
  {
    question: "개인정보는 안전한가요?",
    answer:
      "입력하신 정보는 맞춤 추천에만 사용되며, 제3자에게 제공되지 않습니다. 비로그인으로도 설문 참여가 가능하고, 로그인 시에도 최소한의 정보만 수집해요.",
  },
];

export default function FAQSection() {
  return (
    <section className="bg-muted/50 py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            자주 묻는 질문
          </h2>
        </div>

        <Accordion type="single" collapsible className="mt-10">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-base font-medium">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
