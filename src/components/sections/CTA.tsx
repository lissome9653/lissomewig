"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Phone } from "lucide-react";
import { contact } from "@/data/site";

export function CTA() {
  return (
    <section className="bg-gold-500 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 25% 50%, rgba(255,255,255,0.5) 0%, transparent 50%), radial-gradient(circle at 75% 80%, rgba(255,255,255,0.3) 0%, transparent 50%)",
        }}
      />

      <div className="container-narrow relative py-20 md:py-28">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-xs font-mono tracking-[0.3em] text-white/90 mb-5"
          >
            JOIN LISSOMEWIG
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight"
          >
            지금, 가맹 문의해 보세요
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-white/90 leading-relaxed"
          >
            지역·예산·관심 라인업만 알려주시면 본사 담당자가 1:1로 상담드립니다.
            <br className="hidden md:block" />
            가발 사업이 처음이신 분도 부담 없이 문의해 주세요.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-charcoal-900 hover:bg-charcoal-950 px-8 py-4 text-base md:text-lg font-semibold text-white transition shadow-lg"
            >
              가맹 문의 신청
              <ArrowRight className="size-5" />
            </Link>
            <a
              href={`tel:${contact.phoneInquiry.replace(/-/g, "")}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur border border-white/40 px-8 py-4 text-base md:text-lg font-semibold text-white transition"
            >
              <Phone className="size-5" />
              {contact.phoneInquiry}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
