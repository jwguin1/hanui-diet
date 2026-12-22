import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingQuickLinks from "@/components/FloatingQuickLinks";
import { dietDoctors } from "@/lib/clinic";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = pageMetadata(
  "/",
  "일산감비환 · 다이어트 한약 진료 | 일산한의원",
  `일산한의원에서 다이어트 진료를 맡은 한의사 ${dietDoctors.length}명 모두 감비환을 처방합니다. 원장별 진료 요일과 비용, 이마트 풍산점 3층으로 오시는 길을 확인하세요.`,
);

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <head><meta name="format-detection" content="telephone=no" /></head>
      <body className="pt-16 font-sans antialiased">
        <Navigation />
        <aside aria-label="다이어트 진료 변경 안내" className="bg-cocoa-700 px-5 py-4 text-center text-sm leading-6 text-cream [word-break:keep-all] md:text-base">
          <strong>비대면 다이어트 진료 종료 안내</strong>
          <p className="mx-auto mt-1 max-w-2xl [text-wrap:balance]">정부의 비대면 진료 정책이 바뀌면서 일산한의원은 2026년 12월 22일(화) 이후 다이어트 진료와 감비환 처방을 대면으로만 진행합니다.</p>
          <p className="mt-2">멀리 계신 분들께 불편을 드려 죄송합니다.</p>
          <p className="[text-wrap:balance]">오시기 전에 전화나 카카오톡으로 편하게 연락 주세요. 진료 가능한 시간을 안내해 드릴게요.</p>
        </aside>
        {children}
        <Footer />
        <FloatingQuickLinks />
      </body>
    </html>
  );
}
