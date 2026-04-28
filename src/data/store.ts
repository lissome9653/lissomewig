export const storeSection = {
  preHeadline: "OUR STORE",
  heading: "리썸가발 본점, 직접 둘러보세요",
  subheading:
    "넓고 쾌적한 인테리어, 가발 사용자 중심으로 설계된 프라이빗 룸. 사진과 영상으로 먼저 만나보시고, 네이버 플레이스에서 위치와 후기까지 확인하실 수 있습니다.",
};

export type StorePhoto = {
  src: string;
  caption: string;
};

/**
 * 본점 갤러리 — 추후 실제 매장 사진으로 교체.
 * 현재는 살롱·인테리어 컨셉의 placeholder 이미지입니다.
 */
export const storeGallery: StorePhoto[] = [
  {
    src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200&q=80&auto=format&fit=crop",
    caption: "프리미엄 살롱 무드의 메인 시술 공간",
  },
  {
    src: "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=1200&q=80&auto=format&fit=crop",
    caption: "1:1 응대를 위한 프라이빗 룸",
  },
  {
    src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1200&q=80&auto=format&fit=crop",
    caption: "디자이너의 세밀한 피팅·스타일링",
  },
  {
    src: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=1200&q=80&auto=format&fit=crop",
    caption: "가발 디스플레이 · 라인업 소개",
  },
  {
    src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=1200&q=80&auto=format&fit=crop",
    caption: "스타일링 · 컷 마무리 코너",
  },
  {
    src: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=1200&q=80&auto=format&fit=crop",
    caption: "고객님께 맞춘 색상·결 매칭",
  },
];

export const storeChannels = {
  youtube: {
    label: "유튜브 채널",
    description: "시술 과정·고객 사례·관리법을 영상으로 공유합니다.",
    href: "https://www.youtube.com/channel/UCwjDgaelSuGWEExiFOLF5cQ",
  },
  naverPlace: {
    label: "네이버 플레이스",
    description: "위치·영업 시간·고객 후기를 한눈에 확인하세요.",
    href: "https://naver.me/5Bwd6wte",
  },
};
