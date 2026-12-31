import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText } from "lucide-react";
import PageHero from "@/components/PageHero";
import ServiceFaqTestimonials from "@/components/ServiceFaqTestimonials";

export const metadata: Metadata = {
  title: "Content Marketing Services | DemandFluence",
  description:
    "B2B content marketing and syndication services: whitepapers, case studies, webcasts, and targeted content distribution that drives qualified leads.",
};

const BENEFITS = [
  "Sustainable and influential marketing",
  "Significant website traffic generation",
  "Increased potential to connect with prospects",
  "SEO benefits",
];

export default function ContentMarketingServicesPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="Content Marketing Services"
        breadcrumbLabel="Services › Content Marketing Services"
        subtitle="Turn whitepapers, case studies, and industry insights into qualified B2B demand."
        backgroundImage="/images/content-marketing-services.jpg"
      />

      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="w-10 h-0.5 bg-[#003366] mb-3" />
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0a4d8c] mb-1.5">
                SERVICES
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
                Content Marketing Services
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              <p>
                DemandFluence knows exactly how to leverage your content for generating more leads
                at the costs you want to pay. High-quality, relevant content—placed rightly—has
                immense power to grab customers&apos; attention and acquire prospects.
              </p>
              <p>
                Your prospects begin their buying cycle by searching for trusted opinions,
                whitepapers, case studies, webcasts, and analyst reports. We effortlessly manage
                your content syndication program so your assets reach the exact right audience
                profile without wasting budget.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {BENEFITS.map((b) => (
                <div
                  key={b}
                  className="flex items-center gap-2.5 rounded-xl bg-white border border-gray-200 px-3.5 py-3 text-xs sm:text-sm font-semibold text-[#002244] shadow-2xs"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#003366] shrink-0" />
                  <span>{b}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-[#003366] hover:bg-[#002244] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-md transition-all hover:scale-[1.02]"
              >
                <FileText className="w-4 h-4" />
                <span>Protect Your Marketing Budget</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/content-marketing-services.jpg"
                alt="B2B Content Marketing Services"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      <ServiceFaqTestimonials faqs={[]} />
    </div>
  );
}
