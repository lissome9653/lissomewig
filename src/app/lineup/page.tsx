import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CTA } from "@/components/sections/CTA";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "가발 라인업 — 100% 인모 핸드메이드 맞춤 가발",
  description:
    "전체 맞춤가발, 부분 맞춤가발, 여성·남성 라인업까지. 100% 인모와 나노스킨, 핸드메이드 한올 제작으로 자연스러운 가발을 제공합니다.",
};

const features = [
  "100% 인모 — 펌·염색 가능",
  "실제 두피 같은 자연스러운 가르마",
  "가볍고 통기성 좋은 특수 가발망",
  "머리카락 빠짐이 적은 고품질 제작",
  "아이롱 펌으로 내 머리와 같은 연출",
  "사용 기간 동안 사후 관리 지속 제공",
];

export default function LineupPage() {
  return (
    <>
      <Navbar />

      <PageHeader
        preHeadline="WIG LINEUP"
        heading="한 분에게 꼭 맞는 라인업"
        description="탈모 범위와 라이프 스타일에 따라 4가지 라인업으로 제안드립니다. 모두 100% 인모, 핸드메이드 제작입니다."
      />

      {/* Features Bar */}
      <section className="bg-charcoal-900 text-white py-12">
        <div className="container-narrow">
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-4">
            {features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 text-sm md:text-base text-white/85"
              >
                <span className="size-1.5 rounded-full bg-gold-500 mt-2 shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Lineup Cards */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-narrow">
          <div className="space-y-16 md:space-y-24">
            {services.map((service, i) => (
              <div
                key={service.number}
                className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                  i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-charcoal-100">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    unoptimized
                  />
                  <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-semibold text-charcoal-900">
                    {service.number}
                  </div>
                </div>

                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-charcoal-900 mb-5 leading-tight">
                    {service.title}
                  </h2>
                  <p className="text-lg text-muted leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Note */}
      <section className="bg-charcoal-900 text-white py-16">
        <div className="container-narrow max-w-3xl mx-auto text-center">
          <p className="text-base md:text-lg text-white/80 leading-relaxed">
            상세한 디자인·가격은 1:1 상담 후 두상 본·라이프스타일을 반영해 안내드립니다.
            <br className="hidden md:block" />
            본점 견학 시 직접 샘플을 만져보고 결정하실 수 있습니다.
          </p>
        </div>
      </section>

      <CTA />
      <Footer />
    </>
  );
}
