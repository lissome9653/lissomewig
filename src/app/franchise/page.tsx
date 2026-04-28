import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CTA } from "@/components/sections/CTA";
import { franchiseSection, franchiseSupports } from "@/data/franchise";
import { processSection, processSteps } from "@/data/process";

const franchiseFAQ = [
  {
    q: "가발 업종 경험이 없어도 가맹할 수 있나요?",
    a: "네, 본사 디자이너 교육 프로그램을 통해 시술·상담·피팅 노하우를 처음부터 전수해 드립니다. 가발이 처음이신 분도 부담 없이 시작하실 수 있도록 본사가 단계별로 동행합니다.",
  },
  {
    q: "가맹비·인테리어 비용은 어느 정도인가요?",
    a: "지역·매장 평수에 따라 달라져, 1:1 미팅에서 구체적으로 안내드립니다. 1차 문의 단계에서는 희망 지역과 예상 자금 규모만 알려주셔도 충분합니다.",
  },
  {
    q: "본사 지원은 어디까지 이뤄지나요?",
    a: "디자이너 교육, 가발 공급, 매장 인테리어 컨설팅, 온라인 마케팅 채널 운영, 운영 매뉴얼 제공까지 — 가맹점이 자리잡을 때까지 본사가 지속적으로 지원합니다.",
  },
  {
    q: "가맹 절차에는 얼마나 걸리나요?",
    a: "문의·미팅·계약·교육·오픈까지 일반적으로 2~3개월 정도 소요됩니다. 입지 확보 상황에 따라 단축되거나 연장될 수 있습니다.",
  },
];

export default function FranchisePage() {
  return (
    <>
      <Navbar />

      <PageHeader
        preHeadline="FRANCHISE"
        heading="리썸가발 가맹, 본사가 끝까지 함께합니다"
        description="가발은 디자이너의 기술이 매출의 90%를 결정하는 업종입니다. 리썸가발은 본사가 직접 디자이너 양성·운영 노하우·사후 관리까지 지원합니다."
      />

      {/* Why Franchise */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 max-w-6xl mx-auto">
            <div className="lg:col-span-5">
              <div className="text-xs font-mono tracking-[0.3em] text-gold-600 mb-5">
                WHY FRANCHISE
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal-900 leading-tight">
                왜 리썸가발 가맹인가
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5 text-lg text-charcoal-900 leading-relaxed">
              <p>
                가발은 <strong className="text-gold-600">고객의 일상에 매일 닿는 디자인 상품</strong>입니다. 한 번 신뢰를 얻으면 사후 관리·재구매가 길게 이어지는 충성도 높은 시장입니다.
              </p>
              <p>
                리썸가발은 본점에서 검증된 시술·상담·운영 노하우를 그대로 전수하고, 100% 인모 핸드메이드 가발을 본사가 직접 공급해 가맹점이 <strong>품질·교육·물류·마케팅</strong> 어느 한 곳에서도 흔들리지 않도록 합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Support Items */}
      <section className="bg-charcoal-900 text-white py-20 md:py-28">
        <div className="container-narrow">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-xs font-mono tracking-[0.3em] text-gold-400 mb-5">
              {franchiseSection.preHeadline}
            </div>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              본사 지원, 6가지 영역
            </h2>
            <p className="mt-6 text-base md:text-lg text-white/75 leading-relaxed">
              {franchiseSection.subheading}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {franchiseSupports.map((item) => (
              <div
                key={item.number}
                className="bg-charcoal-800/60 border border-white/10 rounded-2xl p-7 md:p-8 hover:border-gold-500/50 transition-colors"
              >
                <div className="text-xs font-mono text-gold-400 tracking-widest mb-4">
                  {item.number}
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-3 text-gold-200">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-white/70 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="bg-cream py-20 md:py-28">
        <div className="container-narrow">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-xs font-mono tracking-[0.3em] text-gold-600 mb-5">
              {processSection.preHeadline}
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-charcoal-900 leading-tight">
              {processSection.heading}
            </h2>
            <p className="mt-6 text-base md:text-lg text-muted leading-relaxed">
              {processSection.subheading}
            </p>
          </div>

          <ol className="space-y-4 md:space-y-6 max-w-4xl mx-auto">
            {processSteps.map((step) => (
              <li
                key={step.step}
                className="bg-white rounded-2xl p-6 md:p-8 border border-charcoal-200 flex gap-5 md:gap-8"
              >
                <div className="flex-none size-12 md:size-14 rounded-full bg-gold-500 text-white flex items-center justify-center font-bold text-sm md:text-base shadow-lg shadow-gold-500/30">
                  {step.step}
                </div>
                <div className="flex-1">
                  <div className="text-xs font-semibold text-gold-600 uppercase tracking-widest mb-1">
                    {step.role}
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-charcoal-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-base text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-charcoal-900 text-white py-20 md:py-28">
        <div className="container-narrow">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-mono tracking-[0.3em] text-gold-400 mb-5">
              FAQ
            </div>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              자주 묻는 질문
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
            {franchiseFAQ.map((item) => (
              <div
                key={item.q}
                className="bg-charcoal-800/60 border border-white/10 rounded-2xl p-7 md:p-8"
              >
                <div className="flex items-start gap-3 mb-4">
                  <CheckCircle2 className="size-5 text-gold-400 shrink-0 mt-1" />
                  <h3 className="text-base md:text-lg font-bold text-gold-200 leading-snug">
                    {item.q}
                  </h3>
                </div>
                <p className="text-sm md:text-base text-white/70 leading-relaxed pl-8">
                  {item.a}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gold-500 hover:bg-gold-600 px-8 py-4 text-base md:text-lg font-semibold text-white transition shadow-lg shadow-gold-500/30"
            >
              가맹 문의 신청하기
              <ArrowRight className="size-5" />
            </Link>
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </>
  );
}
