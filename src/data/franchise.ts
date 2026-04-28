export const franchiseSection = {
  preHeadline: "FRANCHISE SUPPORT",
  heading: "본사가 끝까지 함께합니다",
  subheading:
    "가발은 디자이너의 기술이 매출의 90%를 결정하는 업종입니다. 리썸가발은 본사가 직접 디자이너 양성·운영 노하우·사후 관리까지 지원해 가맹점이 자리잡을 때까지 동행합니다.",
};

export type FranchiseSupport = {
  number: string;
  title: string;
  description: string;
};

export const franchiseSupports: FranchiseSupport[] = [
  {
    number: "01",
    title: "디자이너 교육 · 시술 노하우 전수",
    description:
      "본점 원장이 직접 보유한 상담·피팅·시술·스타일링 노하우를 체계적인 커리큘럼으로 전수합니다.",
  },
  {
    number: "02",
    title: "맞춤 인모 가발 · 안정적인 공급",
    description:
      "100% 인모, 나노스킨, 핸드메이드 한올 제작 가발을 본사가 일괄 공급합니다. 품질 관리는 본사가 책임집니다.",
  },
  {
    number: "03",
    title: "매장 인테리어 · 공간 컨설팅",
    description:
      "리썸가발 본점에서 검증된 가발 사용자 중심의 공간 설계 가이드를 제공합니다. 작은 평수에도 프라이빗 룸 구현이 가능합니다.",
  },
  {
    number: "04",
    title: "브랜드 마케팅 · 온라인 채널 운영",
    description:
      "유튜브·네이버 플레이스·홈페이지 등 본사 단위 채널을 활용한 통합 마케팅. 가맹점 콘텐츠 제작도 함께 지원합니다.",
  },
  {
    number: "05",
    title: "운영 매뉴얼 · 고객 응대 시스템",
    description:
      "예약·상담·시술·사후 관리까지 본점에서 운영 중인 매뉴얼을 그대로 가맹점에 적용할 수 있도록 정리해드립니다.",
  },
  {
    number: "06",
    title: "오픈 후 지속 동행",
    description:
      "오픈 이후에도 신제품·트렌드·고객 케이스를 본사가 지속적으로 공유합니다. 가맹점이 안정 운영될 때까지 본사가 함께합니다.",
  },
];
