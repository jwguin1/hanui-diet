import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { dietDoctors, KAKAO_CHAT_URL, TELEHEALTH_FORM_URL } from "@/lib/clinic";

const PRODUCT_IMAGE_SRC = "/images/product-gambihwan.png";

// 제품 누끼 PNG가 아직 없을 수 있으므로 빌드 시점에 존재 여부를 확인한다.
// public/images/product-gambihwan.png 를 넣으면 플레이스홀더가 자동으로 교체된다.
const hasProductImage = fs.existsSync(
  path.join(process.cwd(), "public", "images", "product-gambihwan.png")
);

const METRICS = [
  { value: "9,000건+", label: "개원 이래 누적 처방" },
  { value: `${dietDoctors.length}명`, label: "다이어트 진료 담당 한의사", href: "#diet-doctors" },
  { value: "비대면", label: "진료 가능" },
];

export default function HeroSection() {
  return (
    <section className="bg-cream pt-16">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        {/* 제품 이미지 — 모바일에서는 최상단, 데스크톱에서는 우측 */}
        {/* lg 미만에서는 정사각 블록이 화면을 다 차지하지 않도록 폭을 제한한다 */}
        <div className="order-1 mx-auto w-full max-w-[300px] lg:order-2 lg:max-w-none">
          <div className="relative flex aspect-square w-full items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute aspect-square w-[72%] rounded-full bg-blush-100"
            />
            <div className="relative aspect-square w-[88%]">
              {hasProductImage ? (
                <Image
                  src={PRODUCT_IMAGE_SRC}
                  alt="일산감비환 제품 이미지"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-contain"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-[11px] tracking-[0.22em] text-ink-400">
                    제품 이미지
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 텍스트 블록 */}
        <div className="order-2 lg:order-1">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-blush-500 lg:text-[11px]">
            Diet Program
          </p>

          <h1 className="mt-5 text-[32px] font-medium leading-[1.4] tracking-[-0.04em] text-ink-900 lg:text-[46px]">
            빠지지 않는 나잇살,
            <br />
            일산감비환으로.
          </h1>

          <p className="mt-4 text-[13px] leading-[1.85] text-ink-600 lg:text-[15px]">
            일산한의원에서 식사 습관과 수면, 복용 중인 약을 살펴 감비환을 처방합니다.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={TELEHEALTH_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center rounded-full bg-cocoa-500 px-6 py-3 text-[14px] font-medium text-cream transition-colors hover:bg-cocoa-700 sm:w-auto"
            >
              비대면 진료 신청
            </a>
            <a
              href={KAKAO_CHAT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center rounded-full border border-blush-300 px-5 py-3 text-[14px] font-medium text-blush-500 transition-colors hover:bg-blush-100 sm:w-auto"
            >
              카카오톡 상담
            </a>
          </div>

          <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-sand-line pt-5">
            {METRICS.map((metric) => (
              <div key={metric.label} className="flex flex-col items-start">
                <dt className="mt-1 break-keep text-sm text-cocoa-700">
                  {metric.href ? (
                    <a
                      href={metric.href}
                      aria-label={`${metric.label} ${metric.value} 보기`}
                      className="inline-flex min-h-11 items-start underline underline-offset-4"
                    >
                      {metric.label}
                    </a>
                  ) : metric.label}
                </dt>
                <dd className="order-first text-xl font-medium tabular-nums text-ink-900">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
