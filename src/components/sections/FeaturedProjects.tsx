"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, MapPin } from "lucide-react";
import { YoutubeIcon } from "@/components/icons/YoutubeIcon";
import { storeSection, storeGallery, storeChannels } from "@/data/store";

export function FeaturedProjects() {
  return (
    <section className="bg-cream py-20 md:py-32">
      <div className="container-narrow">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full bg-gold-100 border border-gold-200 px-4 py-2 mb-6"
            >
              <span className="size-1.5 rounded-full bg-gold-500" />
              <span className="text-sm font-medium text-gold-700">
                {storeSection.preHeadline}
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl md:text-5xl font-bold text-charcoal-900 tracking-tight leading-tight"
            >
              {storeSection.heading}
            </motion.h2>
          </div>
          <div className="lg:col-span-5 lg:flex lg:items-end">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base md:text-lg text-muted leading-relaxed"
            >
              {storeSection.subheading}
            </motion.p>
          </div>
        </div>

        {/* Gallery — 2 large + 4 small (asymmetric) */}
        <div className="grid lg:grid-cols-3 gap-4 md:gap-6">
          {storeGallery.slice(0, 6).map((photo, i) => (
            <motion.figure
              key={photo.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className={`relative overflow-hidden rounded-2xl bg-charcoal-100 group ${
                i === 0 ? "lg:col-span-2 lg:row-span-2" : ""
              }`}
            >
              <div className={`relative ${i === 0 ? "aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[480px]" : "aspect-[4/3]"}`}>
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  sizes={i === 0 ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 1024px) 100vw, 33vw"}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/60 via-charcoal-950/10 to-transparent" />
                <figcaption className="absolute bottom-0 left-0 right-0 p-4 md:p-5 text-sm md:text-base text-white font-medium">
                  {photo.caption}
                </figcaption>
              </div>
            </motion.figure>
          ))}
        </div>

        {/* External channels — YouTube + Naver Place */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid md:grid-cols-2 gap-4 md:gap-6 mt-6 md:mt-8"
        >
          <a
            href={storeChannels.youtube.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-5 p-6 md:p-7 rounded-2xl bg-charcoal-900 text-white border border-charcoal-800 hover:border-gold-500/60 transition-all"
          >
            <span className="flex-none size-12 md:size-14 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center group-hover:bg-gold-500 group-hover:text-white transition-colors">
              <YoutubeIcon className="size-6" />
            </span>
            <div className="flex-1">
              <div className="text-xs font-mono tracking-widest text-gold-400 mb-1">
                YOUTUBE
              </div>
              <div className="text-base md:text-lg font-bold mb-1">
                {storeChannels.youtube.label}
              </div>
              <div className="text-sm text-white/65 leading-snug">
                {storeChannels.youtube.description}
              </div>
            </div>
            <ArrowRight className="flex-none size-5 text-white/40 group-hover:text-gold-400 group-hover:translate-x-1 transition-all" />
          </a>

          <a
            href={storeChannels.naverPlace.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-5 p-6 md:p-7 rounded-2xl bg-charcoal-900 text-white border border-charcoal-800 hover:border-gold-500/60 transition-all"
          >
            <span className="flex-none size-12 md:size-14 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center group-hover:bg-gold-500 group-hover:text-white transition-colors">
              <MapPin className="size-6" />
            </span>
            <div className="flex-1">
              <div className="text-xs font-mono tracking-widest text-gold-400 mb-1">
                NAVER PLACE
              </div>
              <div className="text-base md:text-lg font-bold mb-1">
                {storeChannels.naverPlace.label}
              </div>
              <div className="text-sm text-white/65 leading-snug">
                {storeChannels.naverPlace.description}
              </div>
            </div>
            <ArrowRight className="flex-none size-5 text-white/40 group-hover:text-gold-400 group-hover:translate-x-1 transition-all" />
          </a>
        </motion.div>

        {/* Store detail link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-16"
        >
          <Link
            href="/store"
            className="inline-flex items-center gap-2 text-base font-semibold text-charcoal-900 border-b-2 border-charcoal-900 pb-1 hover:text-gold-600 hover:border-gold-600 transition-colors"
          >
            본점 자세히 보기
            <ArrowRight className="size-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
