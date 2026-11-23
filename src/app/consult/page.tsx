import { CLINIC_SCHEDULE_URL, KAKAO_CHAT_URL, TELEHEALTH_FORM_URL } from "@/lib/clinic";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata = pageMetadata(
  "/consult",
  "일산감비환 상담·비대면 진료 신청 | 일산한의원",
  "감비환 복용과 방문 예약은 카카오톡 1:1 채팅이나 전화로 문의하세요. 비대면 진료를 원하시면 일산감비환 간편접수 양식을 작성해 주세요.",
);

export default function ConsultPage() {
  return (
    <main className="bg-warm-50 px-4 pb-20 pt-28 md:py-32">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-bold leading-tight text-warm-900 md:text-4xl">일산감비환 상담 신청</h1>
        <p className="mt-3 text-base leading-relaxed text-warm-700">
          복용 중 궁금한 점이나 방문을 원하는 날짜를 알려주세요.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a href={KAKAO_CHAT_URL} target="_blank" rel="noopener noreferrer"
            className="flex min-h-14 items-center justify-center rounded-xl bg-[#FEE500] px-4 font-semibold text-[#3C1E1E] hover:bg-[#F5DC00]">
            카카오톡 1:1 상담
          </a>
          <a href="tel:031-976-7706"
            className="flex min-h-14 items-center justify-center rounded-xl border border-sand-300 bg-paper px-4 font-semibold text-cocoa-700">
            전화 031-976-7706
          </a>
        </div>
        <section className="mt-8 rounded-2xl border border-sand-line bg-paper p-6 md:p-8">
          <h2 className="text-xl font-bold text-warm-900">비대면 진료를 원하세요?</h2>
          <p className="mt-2 text-base leading-relaxed text-warm-700">
            일산감비환 간편접수 양식에 연락처와 진료 희망 시간을 남겨주세요.
          </p>
          <a href={TELEHEALTH_FORM_URL} target="_blank" rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-cocoa-500 px-6 font-medium text-white hover:bg-cocoa-700">
            비대면 진료 신청하기
          </a>
        </section>
        <a href={CLINIC_SCHEDULE_URL} className="mt-5 inline-flex min-h-11 items-center text-cocoa-700 underline underline-offset-4">
          방문 전 원장별 진료시간표 보기
        </a>
      </div>
    </main>
  );
}
