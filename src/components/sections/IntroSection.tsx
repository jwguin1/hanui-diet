import SectionTitle from "../SectionTitle";
import { DIET_PROGRAM_URL } from "@/lib/clinic";

export default function IntroSection() {
  return (
    <section id="gambi" className="py-20 md:py-28 bg-warm-50 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4">
        <SectionTitle
          subtitle="일산감비환이란?"
          title="일산한의원은 감비환을 어떻게 처방하나요?"
        />

        <div className="space-y-6">
          <div className="bg-paper rounded-2xl p-6 md:p-8 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-coral-100 text-coral-600 flex items-center justify-center font-bold text-lg">
                1
              </div>
              <div>
                <h3 className="text-lg font-bold text-warm-800 mb-2">개원 이래 누적 처방 9,000건 이상</h3>
                <p className="text-warm-600 leading-relaxed">
                  2023년 개원 이후 일산한의원에서 집계한 다이어트 한약 처방 건수입니다.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-paper rounded-2xl p-6 md:p-8 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-coral-100 text-coral-600 flex items-center justify-center font-bold text-lg">
                2
              </div>
              <div>
                <h3 className="text-lg font-bold text-warm-800 mb-2">식사와 수면부터 살피는 처방</h3>
                <p className="text-warm-600 leading-relaxed">
                  식욕이 커지는 시간과 생활 리듬을 확인해 식단 관리를 이어갈 방법을 찾습니다.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-paper rounded-2xl p-6 md:p-8 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-coral-100 text-coral-600 flex items-center justify-center font-bold text-lg">
                3
              </div>
              <div>
                <h3 className="text-lg font-bold text-warm-800 mb-2">몸의 반응에 맞춘 복용량</h3>
                <p className="text-warm-600 leading-relaxed">
                  처음 정한 양으로 복용한 뒤 식사량과 잠이 어떻게 달라졌는지 살펴 복용량을 조정합니다.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 bg-sage-50 rounded-2xl p-6 md:p-8 text-center">
          <a href={DIET_PROGRAM_URL} className="inline-flex min-h-11 items-center text-base font-semibold text-cocoa-700 underline underline-offset-4">
            본원 다이어트 진료 과정과 비용 보기
          </a>
        </div>
      </div>
    </section>
  );
}
