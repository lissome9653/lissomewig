import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "리썸가발 — 프리미엄 맞춤 가발 전문점 · 가맹점 모집",
    template: "%s | 리썸가발",
  },
  description:
    "1:1 책임 시술과 100% 인모 핸드메이드 가발을 제공하는 프리미엄 토탈가발샵. 리썸가발 본점 소개 및 가맹점 모집 안내.",
  keywords: [
    "리썸가발",
    "프리미엄 가발",
    "맞춤 가발",
    "인모 가발",
    "나노스킨 가발",
    "항암 가발",
    "탈모 가발",
    "여성 가발",
    "남성 가발",
    "울산 가발",
    "가발 가맹",
    "가발샵 프랜차이즈",
  ],
  authors: [{ name: "리썸가발" }],
  openGraph: {
    title: "리썸가발 — 프리미엄 맞춤 가발 전문점",
    description:
      "1:1 책임 시술 · 100% 인모 핸드메이드 · 사용자 중심 프라이빗 룸. 가맹점 모집 중.",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full bg-cream text-charcoal-900">
        {children}
      </body>
    </html>
  );
}
