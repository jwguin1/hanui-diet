import { CLINIC_SCHEDULE_URL, KAKAO_CHAT_URL } from "@/lib/clinic";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata = pageMetadata(
  "/consult",
  "일산감비환 대면 진료·예약 안내 | 일산한의원",
  "감비환 복용과 방문 예약은 카카오톡 1:1 채팅이나 전화로 문의하세요.",
);

export default function ConsultPage() {
  return (
    <main className="bg-warm-50 px-4 pb-20 pt-12 md:py-16">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-bold leading-tight text-warm-900 md:text-4xl">일산감비환 대면 진료 안내</h1>
        <p className="mt-3 text-base leading-relaxed text-warm-700">
          방문 예약이나 감비환 복용에 관한 문의는 카카오톡이나 전화로 해주세요.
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
          <h2 className="text-xl font-bold text-warm-900">오시는 길</h2>
          <p className="mt-2 text-base leading-relaxed text-warm-700">
            경기 고양시 일산동구 무궁화로 237, 이마트 풍산점 3층 일산한의원
          </p>
        </section>
        <a href={CLINIC_SCHEDULE_URL} className="mt-5 inline-flex min-h-11 items-center text-cocoa-700 underline underline-offset-4">
          방문 전 원장별 진료시간표 보기
        </a>
      </div>
    </main>
  );
}
