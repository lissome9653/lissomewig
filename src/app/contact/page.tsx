import type { Metadata } from "next";
import { Mail, Phone, Clock, MapPin } from "lucide-react";
import { YoutubeIcon } from "@/components/icons/YoutubeIcon";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { contact } from "@/data/site";

export const metadata: Metadata = {
  title: "문의 — 가맹·시술·견학 · 본사가 직접 응대합니다",
  description:
    "리썸가발 가맹 문의, 가발 시술 상담, 본점 견학 신청. 본사 담당자가 영업일 기준 1~2일 내 직접 연락드립니다.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <PageHeader
        preHeadline="CONTACT"
        heading="본사가 직접 응대합니다"
        description="가맹 / 시술 / 견학 어느 문의든 본사 담당자가 1:1로 답변드립니다. 빠른 답변이 필요하시면 전화로 직접 연락 주셔도 됩니다."
      />

      <section className="bg-cream py-16 md:py-24">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <aside className="lg:col-span-4 space-y-8">
              <div>
                <div className="text-xs font-mono tracking-[0.3em] text-gold-600 mb-3">
                  GET IN TOUCH
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-charcoal-900 leading-tight mb-4">
                  궁금한 점, 편하게 남겨주세요
                </h2>
                <p className="text-base text-muted leading-relaxed">
                  가맹 사업이 처음이신 분도 부담 없이 문의해 주세요. 가발이 어떤 상품이고, 매장 운영이 어떻게 흘러가는지부터 차근히 안내드립니다.
                </p>
              </div>

              <ul className="space-y-5">
                <ContactItem icon={<Phone className="size-5" />} label={contact.phoneInquiryLabel}>
                  <a
                    href={`tel:${contact.phoneInquiry.replace(/-/g, "")}`}
                    className="hover:text-gold-600 transition-colors"
                  >
                    {contact.phoneInquiry}
                  </a>
                </ContactItem>
                <ContactItem icon={<Phone className="size-5" />} label={contact.phoneReservationLabel}>
                  <a
                    href={`tel:${contact.phoneReservation.replace(/-/g, "")}`}
                    className="hover:text-gold-600 transition-colors"
                  >
                    {contact.phoneReservation}
                  </a>
                </ContactItem>
                <ContactItem icon={<Mail className="size-5" />} label="이메일">
                  <a
                    href={`mailto:${contact.email}`}
                    className="hover:text-gold-600 transition-colors break-all"
                  >
                    {contact.email}
                  </a>
                </ContactItem>
                <ContactItem icon={<MapPin className="size-5" />} label="네이버 플레이스">
                  <a
                    href={contact.social.naverPlace}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold-600 transition-colors"
                  >
                    위치·후기 보기
                  </a>
                </ContactItem>
                <ContactItem icon={<YoutubeIcon className="size-5" />} label="유튜브">
                  <a
                    href={contact.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold-600 transition-colors"
                  >
                    채널 둘러보기
                  </a>
                </ContactItem>
                <ContactItem icon={<Clock className="size-5" />} label="응답 시간">
                  <span>영업일 기준 1~2일 내</span>
                </ContactItem>
              </ul>

              <div className="bg-charcoal-900 text-white rounded-2xl p-6 md:p-8">
                <div className="text-xs font-mono tracking-[0.2em] text-gold-400 mb-3">
                  TIP
                </div>
                <p className="text-sm leading-relaxed text-white/85">
                  가맹 문의 시에는 희망 지역 / 자금 규모 / 검토 시기만 알려주셔도 충분합니다. 구체적인 사업성 검토는 1:1 미팅에서 함께 진행합니다.
                </p>
              </div>
            </aside>

            {/* Form */}
            <main className="lg:col-span-8">
              <div className="bg-white rounded-3xl border border-charcoal-200 p-6 md:p-10 lg:p-12 shadow-sm">
                <ContactForm />
              </div>
            </main>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

function ContactItem({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-4">
      <div className="size-10 rounded-full bg-gold-100 flex items-center justify-center text-gold-600 shrink-0">
        {icon}
      </div>
      <div>
        <div className="text-xs text-muted uppercase tracking-wider mb-1">
          {label}
        </div>
        <div className="text-base text-charcoal-900 font-medium">{children}</div>
      </div>
    </li>
  );
}
