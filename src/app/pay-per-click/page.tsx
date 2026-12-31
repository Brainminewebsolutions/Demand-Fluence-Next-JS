import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart,
  CheckCircle2,
  Layout,
  Monitor,
  MousePointerClick,
  Search,
  Share2,
  Sliders,
  Target,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import CardHexOverlay from "@/components/CardHexOverlay";
import ServiceFaqTestimonials from "@/components/ServiceFaqTestimonials";

export const metadata: Metadata = {
  title: "Pay Per Click (PPC) Services | DemandFluence",
  description:
    "Targeted PPC campaign management in Pune and globally—keyword & bid optimization, Google Ads, LinkedIn Ads, landing pages, and ROI-focused conversions.",
};

const EXPECTATIONS = [
  "Optimize PPC keywords and bids for maximum ROI",
  "Customize realistic campaign goals based on your needs and budget",
  "Launch real-time campaigns that drive qualified traffic to your site",
  "Expand into lucrative markets with high-converting paid advertising",
];

const PAID_SERVICES = [
  { title: "Google Adwords Pune", icon: Search },
  { title: "Social Media Advertising", icon: Share2 },
  { title: "Facebook, LinkedIn and Twitter Ads", icon: Target },
  { title: "Landing pages", icon: Layout },
  { title: "Banner Ads", icon: Monitor },
  { title: "PPC Audit", icon: Sliders },
  { title: "PPC Management", icon: MousePointerClick },
  { title: "Display Advertising", icon: BarChart },
];

export default function PayPerClickPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="Pay Per Click"
        breadcrumbLabel="Digital Marketing › Pay Per Click"
        subtitle="Drive targeted, instant traffic and measurable inquiries within your budget."
        backgroundImage="/images/pay-per-click.jpg"
      />

      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="w-10 h-0.5 bg-[#003366] mb-3" />
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0a4d8c] mb-1.5">
                PPC
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
                What to Expect from Our PPC Experts?
              </h2>
            </div>

            <p className="text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              Our experienced team of PPC experts has developed proven methodologies for effective
              campaign management that maximize inquiries and conversions within your budget.
            </p>

            <div className="space-y-2.5">
              {EXPECTATIONS.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#002244]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#003366] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-[#003366] hover:bg-[#002244] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-md transition-all hover:scale-[1.02]"
              >
                <MousePointerClick className="w-4 h-4" />
                <span>Discuss Your PPC Campaign</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/pay-per-click.jpg"
                alt="Pay Per Click Services"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>

        {/* Other Paid Advertising Grid */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="w-10 h-0.5 bg-[#003366] mx-auto mb-3" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
              Other Paid Advertising That Our Company Offers
            </h2>
            <p className="text-sm text-[#54595f] mt-2">
              Comprehensive B2B and B2C paid media solutions continuously optimized for maximum
              clicks and conversions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PAID_SERVICES.map((svc) => {
              const Icon = svc.icon;
              return (
                <article
                  key={svc.title}
                  className="group relative bg-white hover:bg-gradient-to-br hover:from-[#001f44] hover:via-[#003366] hover:to-[#0a4d8c] rounded-2xl border border-gray-200/90 hover:border-[#003366] overflow-hidden p-6 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  <CardHexOverlay />
                  <div className="relative z-10">
                    <div className="w-11 h-11 rounded-xl bg-[#eaf1f8] text-[#003366] flex items-center justify-center mb-4 group-hover:bg-white/15 group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#002244] group-hover:text-white transition-colors">
                      {svc.title}
                    </h3>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ServiceFaqTestimonials faqs={[]} />
    </div>
  );
}
