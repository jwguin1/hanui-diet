import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingQuickLinks from "@/components/FloatingQuickLinks";
import { clinicDoctors } from "@/lib/clinic";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = pageMetadata(
  "/",
  "일산감비환 · 다이어트 한약 진료 | 일산한의원",
  `일산감비환의 진료 과정과 비용, 비대면 진료 신청 방법을 안내합니다. 이마트 풍산점 3층 일산한의원에서 진료하는 한의사 ${clinicDoctors.length}명의 약력과 요일별 진료시간도 확인하세요.`,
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
