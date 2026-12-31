import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe, Search, TrendingUp } from "lucide-react";
import PageHero from "@/components/PageHero";
import CardHexOverlay from "@/components/CardHexOverlay";
import ServiceFaqTestimonials from "@/components/ServiceFaqTestimonials";

export const metadata: Metadata = {
  title: "SEO Services | DemandFluence",
  description:
    "Professional B2B SEO services in Pune and globally—technical SEO, keyword strategy, content optimization, and ongoing search growth.",
};

const SEO_PILLARS = [
  {
    title: "Innovation and Determination",
    icon: TrendingUp,
    description:
      "Through extensive research and strategic planning, we position your business as a true industry forerunner in organic search.",
  },
  {
    title: "End-to-End Maintenance & Support",
    icon: Globe,
    description:
      "From technical SEO and on-page optimization to content and site performance, we manage your SEO from start to finish.",
  },
];

export default function SeoPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="SEO"
        breadcrumbLabel="Digital Marketing › SEO"
        subtitle="Keep your business at the top of search results with data-driven B2B SEO."
        backgroundImage="/images/seo-services.jpg"
      />

      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="w-10 h-0.5 bg-[#003366] mb-3" />
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0a4d8c] mb-1.5">
                SEO PUNE
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
                Search Engine Optimization
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              <p>
                Search Engine Optimization (SEO) is a crucial part of your online marketing
                strategy and plays a decisive role in achieving sustainable digital growth.
              </p>
              <p>
                We work closely with you to understand your business, requirements, and revenue
                objectives—combining technical SEO, keyword strategy, content optimization, and
                digital marketing so your brand stays ahead of the competition.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {[
                "Technical & On-Page SEO",
                "High-Intent B2B Keywords",
                "Content & Authority Building",
                "Continuous Ranking & ROI Tracking",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-xl bg-white border border-gray-200 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#002244]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#003366] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-[#003366] hover:bg-[#002244] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-md transition-all hover:scale-[1.02]"
              >
                <Search className="w-4 h-4" />
                <span>With Us, Your SEO Project is in Great Hands</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/seo-services.jpg"
                alt="Search Engine Optimization Services"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {SEO_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="group relative bg-white hover:bg-gradient-to-br hover:from-[#001f44] hover:via-[#003366] hover:to-[#0a4d8c] rounded-2xl border border-gray-200/90 hover:border-[#003366] overflow-hidden p-7 sm:p-9 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <CardHexOverlay />
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-[#eaf1f8] text-[#003366] flex items-center justify-center mb-5 group-hover:bg-white/15 group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#002244] group-hover:text-white mb-3 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#54595f] group-hover:text-blue-100/95 leading-relaxed transition-colors">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <ServiceFaqTestimonials faqs={[]} />
    </div>
  );
}
