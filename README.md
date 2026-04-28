# 리썸가발 웹사이트

프리미엄 맞춤 가발 전문점 리썸가발의 공식 웹사이트. 본점 소개와 가맹점 모집을 위한 가맹·시술 안내 사이트입니다.

## 기술 스택

- **프레임워크**: [Next.js 16](https://nextjs.org) (App Router, React 19, Turbopack)
- **스타일**: [Tailwind CSS v4](https://tailwindcss.com)
- **애니메이션**: [Motion](https://motion.dev)
- **아이콘**: [Lucide](https://lucide.dev)
- **폰트**: [Pretendard](https://github.com/orioncactus/pretendard)
- **이메일**: [Resend](https://resend.com)
- **호스팅**: [Vercel](https://vercel.com)

## 페이지 구조

- `/` — 홈 (Hero / 브랜드 / 6 강점 / 가발 라인업 / 본점 / 본사 지원 / 가맹 절차 / CTA)
- `/brand` — 브랜드 소개 (인사말 풀 카피 + 6 강점 + Brand Promise)
- `/lineup` — 가발 라인업 (4개 라인 + 6가지 품질 특징)
- `/store` — 본점 둘러보기 (네이버 / 유튜브 / 매장 갤러리)
- `/franchise` — 가맹 안내 (본사 지원 6 + 가맹 절차 5단계 + FAQ)
- `/contact` — 가맹·시술 문의 폼

## 콘텐츠 수정 방법

모든 텍스트는 `src/data/*.ts` 파일에 정리되어 있습니다. 텍스트만 수정하려면 디자인을 건드리지 않고 해당 데이터 파일만 편집하면 됩니다.

| 파일 | 내용 |
| --- | --- |
| `src/data/site.ts` | 상호 / 메뉴 / 연락처 |
| `src/data/hero.ts` | Hero 섹션 카피 |
| `src/data/about.ts` | 브랜드 소개 + 강조 통계 |
| `src/data/values.ts` | 6가지 강점 (왜 리썸가발) |
| `src/data/services.ts` | 가발 라인업 4종 |
| `src/data/store.ts` | 본점 갤러리 + 외부 채널 |
| `src/data/franchise.ts` | 본사 지원 6항목 |
| `src/data/process.ts` | 가맹 절차 5단계 |

## 환경 변수

`.env.local` 파일에 다음 값을 설정합니다 (Resend 폼 발송용).

```
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxx
CONTACT_EMAIL_TO=받는-이메일@example.com
```

## 개발 실행

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속.

## 배포

GitHub의 `main` 브랜치에 푸시하면 Vercel이 자동으로 빌드·배포합니다.

---

© 리썸가발 · 프리미엄 맞춤 가발 전문점
