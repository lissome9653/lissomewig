"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { franchiseSection, franchiseSupports } from "@/data/franchise";

/**
 * Home의 가맹 지원 섹션 (파일명은 호환을 위해 Media 유지).
 * 본사가 가맹점에 제공하는 6가지 지원 항목을 카드 그리드로 노출합니다.
 */
export function Media() {
  return (
    <section className="bg-charcoal-900 py-20 md:py-32 text-white">
      <div className="container-narrow">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-xs font-mono tracking-[0.3em] text-gold-400 mb-5"
          >
            {franchiseSection.preHeadline}
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold tracking-tight leading-tight"
          >
            {franchiseSection.heading}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-white/70 leading-relaxed"
          >
            {franchiseSection.subheading}
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {franchiseSupports.map((item, i) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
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
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-16"
        >
          <Link
            href="/franchise"
            className="inline-flex items-center gap-2 rounded-full bg-gold-500 hover:bg-gold-600 px-8 py-4 text-base font-semibold text-white transition shadow-lg shadow-gold-500/30"
          >
            가맹 안내 자세히 보기
            <ArrowRight className="size-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
