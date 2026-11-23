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
  `일산한의원에서 다이어트 진료를 맡은 한의사 ${dietDoctors.length}명 모두 감비환을 처방합니다. 원장별 진료 요일과 비용, 이마트 풍산점 3층 방문 안내와 비대면 진료 신청 방법을 확인하세요.`,
);

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <head><meta name="format-detection" content="telephone=no" /></head>
      <body className="font-sans antialiased">
        <Navigation />
        {children}
        <Footer />
        <FloatingQuickLinks />
      </body>
    </html>
  );
}
