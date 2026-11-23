import Image from "next/image";
import { clinicDoctors, CLINIC_DOCTORS_URL, CLINIC_SCHEDULE_URL, KAKAO_CHAT_URL } from "@/lib/clinic";
import SectionTitle from "../SectionTitle";

export default function DoctorSection() {
  return (
    <section id="diet-doctors" className="scroll-mt-16 bg-warm-50 py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-4">
        <SectionTitle
          title={`일산한의원 전체 의료진 ${clinicDoctors.length}명`}
          description="원장님을 선택하면 본원 약력과 진료 분야를 볼 수 있습니다."
        />

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 md:gap-5">
          {clinicDoctors.map((doc) => (
            <li key={doc.slug}>
              <a
                href={`${CLINIC_DOCTORS_URL}#${doc.slug}`}
                className="block overflow-hidden rounded-2xl border border-sand-line bg-paper transition-shadow hover:shadow-md focus-visible:outline-cocoa-500"
              >
                <div className="relative aspect-[3/4] bg-cream">
                  <Image
                    src={doc.image}
                    alt=""
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 240px"
                  />
                </div>
                <span className="flex items-baseline justify-center gap-1.5 px-2 py-3 text-lg font-bold text-warm-900">
                  {doc.name}<span className="text-sm font-normal text-cocoa-700">원장</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-7 text-center text-base leading-relaxed text-warm-700">
          감비환 진료를 원하시면 방문 희망일을 알려주세요. 담당 원장의 진료 시간을 안내합니다.
        </p>
        <div className="mt-3 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-4">
          <a href={CLINIC_SCHEDULE_URL} className="inline-flex min-h-11 items-center rounded-full border border-cocoa-500 px-5 py-2 font-medium text-cocoa-700 hover:bg-paper">
            본원 전체 의료진 {clinicDoctors.length}명 진료시간표
          </a>
          <a href={KAKAO_CHAT_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-[#FEE500] px-5 py-2 font-medium text-[#3C1E1E] hover:bg-[#F5DC00]">
            감비환 카카오톡 상담
          </a>
        </div>
      </div>
    </section>
  );
}
