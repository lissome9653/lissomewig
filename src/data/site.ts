/**
 * 리썸가발 사이트 콘텐츠 데이터
 * 카피·연락처·메뉴 등 사이트 전반의 콘텐츠를 한 곳에서 관리합니다.
 * 텍스트 수정은 이 파일만 편집하면 사이트 전체에 반영됩니다.
 */

export const siteConfig = {
  /** 짧은 브랜드명 (SEO 메타 / 카피 등) */
  name: "리썸가발",
  /** 정식 표기 */
  legalName: "리썸가발",
  tagline: "프리미엄 맞춤 가발 전문점",
  description:
    "1:1 책임 시술과 100% 인모 핸드메이드 가발을 제공하는 프리미엄 토탈가발샵. 본점 소개 및 가맹점 모집 안내.",
  url: "https://lissomewig.com",
};

export const contact = {
  email: "abc@naver.com",
  /** 관리·시술 예약 (매장 직통) */
  phoneReservation: "052-233-0486",
  phoneReservationLabel: "관리 예약",
  /** 가맹·일반 상담 */
  phoneInquiry: "010-3885-9653",
  phoneInquiryLabel: "상담 문의",
  address: "리썸가발 본점",
  social: {
    youtube: "https://www.youtube.com/channel/UCwjDgaelSuGWEExiFOLF5cQ",
    naverPlace: "https://naver.me/5Bwd6wte",
  },
};

export const navigation = [
  { label: "홈", href: "/" },
  { label: "브랜드", href: "/brand" },
  { label: "가발 라인업", href: "/lineup" },
  { label: "본점", href: "/store" },
  { label: "가맹 안내", href: "/franchise" },
  { label: "문의", href: "/contact" },
];

export const cta = {
  primary: { label: "가맹 문의", href: "/contact" },
  topNav: { label: "가맹 문의", href: "/contact" },
};
