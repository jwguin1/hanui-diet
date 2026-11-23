"use client";

import { useState } from "react";
import SectionTitle from "../SectionTitle";

const faqs = [
  {
    q: "감비환은 어떤 약인가요?",
    a: "감비환은 일산한의원에서 체중 관리를 위해 처방하는 한약입니다. 첫 진료 때 식사량이 늘어난 시간대와 수면, 복용 중인 약을 살펴 처방과 복용량을 정합니다.",
  },
  {
    q: "부작용은 없나요?",
    a: "복용 후 가슴이 두근거리거나 잠들기 어렵고 손이 떨리면 다음 복용 전에 한의원에 연락해 주세요. 원장이 증상을 듣고 용량을 줄이거나 처방을 바꿉니다. 고혈압·심장질환이 있거나 다른 약을 드신다면 첫 진료 때 알려주세요.",
  },
  {
    q: "수유 중에도 복용 가능한가요?",
    a: "수유 중에는 복용을 권장하지 않습니다. 수유 종료 후 시작하시는 것을 권장드리며, 정확한 시기는 상담 시 안내해 드립니다.",
  },
  {
    q: "얼마나 빠질 수 있나요?",
    a: "첫 진료 때 현재 체중과 최근 체중 변화, 생활 리듬을 바탕으로 목표를 함께 정합니다. 이후 체중 추이와 식사량을 보며 감량 속도와 복용 계획을 조절합니다.",
  },
  {
    q: "운동을 못 해도 효과가 있나요?",
    a: "운동할 시간이 적다면 평소 식사 시간과 간식, 수면부터 살펴봅니다. 출퇴근길 걷기처럼 일상에서 꾸준히 할 수 있는 활동을 골라 계획을 짭니다.",
  },
  {
    q: "요요가 오지 않나요?",
    a: "목표 체중에 가까워지면 원장과 복용을 줄이거나 마칠 시점을 정합니다. 감량 중에 잘 맞았던 식사 습관과 활동을 유지하고, 체중이 다시 오를 때 조정할 점도 함께 짚습니다.",
  },
  {
    q: "비용은 얼마인가요?",
    a: "1상자 100포 기준 노랑 9만원, 핑크 11만원입니다. 하루 1포 기준 100일, 하루 2포 기준 50일 분량이며 복용량은 진료 후 정합니다. 자세한 가격은 비용 안내 섹션을 참고해 주세요.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-28 bg-warm-50">
      <div className="max-w-3xl mx-auto px-4">
        <SectionTitle subtitle="FAQ" title="자주 묻는 질문" />

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-paper rounded-2xl shadow-sm overflow-hidden">
              <button
                type="button"
                aria-expanded={openIndex === i}
                aria-controls={`diet-faq-answer-${i}`}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-5 md:p-6 flex items-center justify-between text-left"
              >
                <span className="font-semibold text-warm-800 text-base pr-4">
                  {faq.q}
                </span>
                <svg
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className={`flex-shrink-0 text-warm-400 transition-transform ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                >
                  <path d="M5 8l5 5 5-5" />
                </svg>
              </button>
              <div
                id={`diet-faq-answer-${i}`}
                aria-hidden={openIndex !== i}
                className={`accordion-content ${openIndex === i ? "open" : ""}`}
              >
                <div className="px-5 md:px-6 pb-5 md:pb-6">
                  <p className="text-warm-700 text-base leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
