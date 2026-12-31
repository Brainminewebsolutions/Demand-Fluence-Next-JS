import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import PageHero from "@/components/PageHero";
import ServiceEnquirySection from "@/components/ServiceEnquirySection";
import ServiceFaqTestimonials from "@/components/ServiceFaqTestimonials";

export const metadata: Metadata = {
  title: "Email Campaigns | DemandFluence",
  description:
    "High-converting B2B email marketing campaigns with compelling subject lines, concise copy, and targeted follow-ups that achieve 35-61% open rates.",
};

const DELIVERABLES = [
  "Drafting an attractive email",
  "Creating engaging subject lines",
  "Building a concise, to-the-point email body",
  "Incorporating catchy, relevant images",
  "Integrating relevant social links",
  "Creating a strong CTA, directing your prospects to the next step",
];

export default function EmailCampaignsPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="Email Campaigns"
        breadcrumbLabel="Services › Email Campaigns"
        subtitle="Consistent, high-converting B2B email outreach engineered for 35–61% open rates."
        backgroundImage="/images/email-campaigns.jpg"
      />

      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="w-10 h-0.5 bg-[#003366] mb-3" />
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0a4d8c] mb-1.5">
                SERVICES
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">Email Campaigns</h2>
            </div>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              <p className="font-semibold text-[#002244]">
                Imagine your email open rates boosting from the usual 5–10% all the way up to
                55–61%. Campaign over campaign, we consistently hit 35–61%.
              </p>
              <p>
                Content is king and has immense potential to attract more buyers to contact you.
                Maintaining consistent email communication with your target prospects builds trust,
                credibility, and qualified leads—keeping your brand top-of-mind when decision-makers
                are ready to buy.
              </p>
            </div>

            <div className="pt-1">
              <h3 className="text-base font-bold text-[#002244] mb-3">What do we help you with?</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DELIVERABLES.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl bg-white border border-gray-200 px-3.5 py-3 text-xs sm:text-sm font-medium text-[#002244] shadow-2xs"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#003366] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-[#003366] hover:bg-[#002244] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-md transition-all hover:scale-[1.02]"
              >
                <Mail className="w-4 h-4" />
                <span>Launch Your Email Campaign</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/email-campaigns.jpg"
                alt="B2B Email Marketing Campaigns"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      <ServiceEnquirySection formName="Email Campaigns" />

      <ServiceFaqTestimonials faqs={[]} />
    </div>
  );
}
