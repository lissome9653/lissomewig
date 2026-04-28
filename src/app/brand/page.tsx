import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CTA } from "@/components/sections/CTA";
import { values } from "@/data/values";
import { stats } from "@/data/about";

export const metadata: Metadata = {
  title: "브랜드 소개 — 디자이너 원장이 직접 책임지는 가발샵",
  description:
    "리썸가발은 유명 헤어샵 출신 디자이너 원장이 상담부터 시술·피팅·스타일링까지 1:1로 책임 진행하는 프리미엄 토탈가발샵입니다.",
};

export default function BrandPage() {
  return (
    <>
      <Navbar />

      <PageHeader
        preHeadline="BRAND"
        heading="디자이너의 감성과 기술력으로, 한 분만의 가발을 만듭니다"
        description="리썸가발은 가발이 단순 제품이 아닌 디자인이라는 철학을 지킵니다."
      />

      {/* Brand Story */}
      <section className="bg-cream py-20 md:py-32">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <div className="text-xs font-mono tracking-[0.3em] text-gold-600 mb-5">
                OUR STORY
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal-900 leading-tight">
                프리미엄 토탈가발샵,
                <br />
                리썸가발 본점
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6 text-lg text-charcoal-900 leading-relaxed">
              <p>
                <strong className="text-gold-600">프리미엄 (전체 항암 맞춤가발) 전문 토탈가발샵</strong>, 리썸가발 본점입니다. 유명 헤어샵과 프리미엄 가발샵에서 다년간 근무한 실력파 디자이너 원장이 상담·시술·피팅·스타일링까지 전 과정을 1:1로 책임 진행합니다.
              </p>
              <p>
                고객님들의 편안함을 위해 넓고 쾌적하며 깔끔한 인테리어, <strong>가발 사용자 중심으로 특화된 공간</strong>을 마련했습니다. 분주한 일상 속에서 오직 나에게 집중할 수 있는 프라이빗 룸과 편안한 환경을 함께 누리실 수 있습니다.
              </p>
              <p>
                고객마다 다른 탈모 범위와 두상·스타일을 반영해 단 한 분만을 위한 맞춤 디자인으로 제작합니다. 수년간의 연구와 개발로 <strong>100% 인모, 나노스킨, 핸드메이드 한올 제작</strong>까지 — 자연스럽고 디테일한 퀄리티를 약속합니다.
              </p>
              <p className="text-base text-muted italic pt-4 border-l-2 border-gold-500 pl-5">
                "가발은 만들어 파는 제품이 아니라, 한 분 한 분의 일상에 자연스럽게 스며들어야 하는 디자인입니다."
                <br />
                — 리썸가발 본점 원장
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-charcoal-900 text-white py-20 md:py-28">
        <div className="container-narrow">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="h-px w-12 bg-gold-500 mb-5" />
                <div className="text-4xl md:text-5xl font-bold tracking-tight mb-3 text-gold-400">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-white/70 leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Values */}
      <section className="bg-cream py-20 md:py-32">
        <div className="container-narrow">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-xs font-mono tracking-[0.3em] text-gold-600 mb-5">
              SIX REASONS
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-charcoal-900 leading-tight">
              리썸가발이 지키는 6가지 기준
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {values.map((value) => (
              <div
                key={value.label}
                className="bg-white rounded-2xl p-8 md:p-10 border border-charcoal-200 hover:border-gold-500/50 transition-colors"
              >
                <div className="flex items-start gap-5">
                  <span className="text-sm font-mono text-gold-500 tracking-widest pt-2">
                    {value.label}
                  </span>
                  <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-bold text-charcoal-900 mb-4">
                      {value.title}
                    </h3>
                    <p className="text-base md:text-lg text-muted leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promise */}
      <section className="bg-charcoal-900 text-white py-20 md:py-28">
        <div className="container-narrow max-w-4xl mx-auto text-center">
          <div className="text-xs font-mono tracking-[0.3em] text-gold-400 mb-5">
            BRAND PROMISE
          </div>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-8">
            여러분의 새로운 모습과 자신감,<br />
            리썸가발에서 찾아드립니다
          </h2>
          <p className="text-base md:text-lg text-white/75 leading-relaxed">
            리썸가발은 20~60대까지 다양한 탈모 고민을 가진 고객님이 자연스러운 스타일과 자신감을 되찾으실 수 있도록, 차별화된 가발 전문 헤어매장으로서의 책임을 지킵니다.
          </p>
        </div>
      </section>

      <CTA />
      <Footer />
    </>
  );
}
