import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CTA } from "@/components/sections/CTA";
import { MapPin, Phone, ArrowRight } from "lucide-react";
import { YoutubeIcon } from "@/components/icons/YoutubeIcon";
import { storeGallery, storeChannels } from "@/data/store";
import { contact } from "@/data/site";

export const metadata: Metadata = {
  title: "본점 둘러보기 — 리썸가발 매장 갤러리·위치",
  description:
    "프라이빗 룸과 가발 사용자 중심의 공간 설계. 리썸가발 본점 매장 갤러리와 네이버 플레이스, 유튜브 채널을 한 페이지에서 확인하세요.",
};

export default function StorePage() {
  return (
    <>
      <Navbar />

      <PageHeader
        preHeadline="OUR STORE"
        heading="리썸가발 본점, 직접 둘러보세요"
        description="넓고 쾌적한 인테리어, 가발 사용자 중심으로 설계된 프라이빗 룸. 사진·영상·네이버 플레이스에서 먼저 만나보세요."
      />

      {/* Channel Cards */}
      <section className="bg-cream py-12 md:py-16">
        <div className="container-narrow">
          <div className="grid md:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
            <a
              href={storeChannels.naverPlace.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-6 rounded-2xl bg-white border border-charcoal-200 hover:border-gold-500/60 transition-all"
            >
              <span className="flex-none size-12 rounded-full bg-gold-100 text-gold-600 flex items-center justify-center group-hover:bg-gold-500 group-hover:text-white transition-colors">
                <MapPin className="size-5" />
              </span>
              <div className="flex-1">
                <div className="text-xs font-mono text-gold-600 mb-1">
                  NAVER PLACE
                </div>
                <div className="text-base font-bold text-charcoal-900">
                  위치·후기 보기
                </div>
              </div>
              <ArrowRight className="flex-none size-4 text-charcoal-400 group-hover:text-gold-600 transition-colors" />
            </a>
            <a
              href={storeChannels.youtube.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-6 rounded-2xl bg-white border border-charcoal-200 hover:border-gold-500/60 transition-all"
            >
              <span className="flex-none size-12 rounded-full bg-gold-100 text-gold-600 flex items-center justify-center group-hover:bg-gold-500 group-hover:text-white transition-colors">
                <YoutubeIcon className="size-5" />
              </span>
              <div className="flex-1">
                <div className="text-xs font-mono text-gold-600 mb-1">
                  YOUTUBE
                </div>
                <div className="text-base font-bold text-charcoal-900">
                  채널 둘러보기
                </div>
              </div>
              <ArrowRight className="flex-none size-4 text-charcoal-400 group-hover:text-gold-600 transition-colors" />
            </a>
            <a
              href={`tel:${contact.phoneReservation.replace(/-/g, "")}`}
              className="group flex items-center gap-4 p-6 rounded-2xl bg-white border border-charcoal-200 hover:border-gold-500/60 transition-all"
            >
              <span className="flex-none size-12 rounded-full bg-gold-100 text-gold-600 flex items-center justify-center group-hover:bg-gold-500 group-hover:text-white transition-colors">
                <Phone className="size-5" />
              </span>
              <div className="flex-1">
                <div className="text-xs font-mono text-gold-600 mb-1">
                  RESERVATION
                </div>
                <div className="text-base font-bold text-charcoal-900">
                  {contact.phoneReservation}
                </div>
              </div>
              <ArrowRight className="flex-none size-4 text-charcoal-400 group-hover:text-gold-600 transition-colors" />
            </a>
          </div>
        </div>
      </section>

      {/* Gallery — Masonry */}
      <section className="bg-cream pb-20 md:pb-28">
        <div className="container-narrow">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-mono tracking-[0.3em] text-gold-600 mb-3">
              GALLERY
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal-900 leading-tight">
              매장 둘러보기
            </h2>
            <p className="mt-4 text-base text-muted leading-relaxed">
              현재는 placeholder 이미지로 노출되며, 추후 실제 본점 사진으로 교체될 예정입니다.
            </p>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-6">
            {storeGallery.map((photo) => (
              <figure
                key={photo.src}
                className="break-inside-avoid mb-4 md:mb-6 rounded-2xl overflow-hidden bg-charcoal-100 group"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={photo.src}
                    alt={photo.caption}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    unoptimized
                  />
                </div>
                <figcaption className="p-4 md:p-5 bg-white text-sm md:text-base text-charcoal-900 leading-relaxed border-t border-charcoal-200">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </>
  );
}
