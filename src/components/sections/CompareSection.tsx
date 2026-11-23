import SectionTitle from "../SectionTitle";
import { DIET_PROGRAM_URL } from "@/lib/clinic";

export default function CompareSection() {
  return (
    <section className="bg-warm-100 px-4 py-16 md:py-20">
      <div className="mx-auto max-w-3xl">
        <SectionTitle title="다른 다이어트 약을 먹고 있는데 바꿔도 될까요?" />
        <div className="rounded-2xl bg-paper p-6 text-base leading-relaxed text-warm-700 md:p-8">
          <p>지금 드시는 약의 이름이나 처방전을 가져오세요. 원장이 복용 기간과 효과, 불편했던 점을 듣고 감비환을 시작할지 함께 정합니다.</p>
          <p className="mt-3">이전에 식욕억제제를 먹고 가슴이 뛰거나 잠을 설쳤다면 그때의 증상도 말씀해 주세요.</p>
          <a href={DIET_PROGRAM_URL + "#diet-safety"} className="mt-3 inline-flex min-h-11 items-center font-medium text-cocoa-700 underline underline-offset-4">
            감비환 복용 중 연락해야 하는 증상 보기
          </a>
        </div>
      </div>
    </section>
  );
}
