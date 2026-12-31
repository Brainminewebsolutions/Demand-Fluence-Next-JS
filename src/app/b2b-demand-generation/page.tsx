import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeDollarSign,
  CalendarCheck,
  CheckCircle2,
  Globe2,
  ShieldCheck,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import ServiceFaqTestimonials, { type ServiceFaq } from "@/components/ServiceFaqTestimonials";

export const metadata: Metadata = {
  title: "B2B Demand Generation Company | DemandFluence",
  description:
    "Expert B2B demand generation services designed to drive qualified leads and measurable growth through targeted outreach and data-driven strategies.",
};

const REASONS = [
  { title: "Qualified Leads", icon: CalendarCheck },
  { title: "Expertise", icon: Award },
  { title: "High-quality verified data", icon: CheckCircle2 },
  { title: "Multinational coverage", icon: Globe2 },
  { title: "Source authenticity assured", icon: ShieldCheck },
  { title: "Cost-effective pricing", icon: BadgeDollarSign },
];

const FAQS: ServiceFaq[] = [
  {
    q: "1. What is B2B Demand Generation?",
    a: "B2B demand generation services identify and attract qualified decision-makers, build brand awareness, and create a pipeline of sales-ready leads through targeted outreach, content marketing, and multi-channel campaigns.",
  },
  {
    q: "2. How do you ensure lead quality?",
    a: "We use advanced filtering techniques to identify decision-makers, verify their roles and authority, and ensure contact data is current. Our outreach specialists engage prospects who match your target criteria before delivering them as meeting-ready leads.",
  },
  {
    q: "3. What makes your demand generation different from appointment setting?",
    a: "Demand generation focuses on building awareness and interest through content, SEO, paid campaigns, and nurturing. Appointment setting focuses on securing meetings and demos. We often work together - demand generation fills the pipeline, appointment setting converts it into meetings.",
  },
  {
    q: "4. How many leads can I expect?",
    a: "Our demand generation services are scalable and tailored to your goals. We work with you to establish KPIs and deliver a consistent flow of qualified leads based on your industry, product complexity, and target personas.",
  },
  {
    q: "5. What information do you need to get started?",
    a: "We require your Ideal Customer Profile (ICP), target industries, persona details, product/service offerings, and call-to-value messaging. The more specific you are, the better results we can deliver.",
  },
];

export default function DemandGenerationPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="B2B Demand Generation Company"
        breadcrumbLabel="Services › B2B Demand Generation"
        subtitle="Driving qualified leads and measurable growth through targeted outreach and data-driven strategies."
        backgroundImage="/images/imgi_147_demand-fluence-logo.webp"
      />

      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="w-10 h-0.5 bg-[#003366] mb-3" />
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0a4d8c] mb-1.5">
                SERVICES
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
                B2B Demand Generation Company
              </h2>
            </div>
            <div className="space-y-4 text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              <p>
                Need more qualified leads on your calendar? Our B2B demand generation services are designed to help sales teams connect with decision-makers faster. We handle prospect identification, audience targeting, and multi-channel campaigns so your sales team can focus on closing deals.
              </p>
              <p>
                Our demand generation process includes strategic content creation, SEO optimization, paid advertising, and lead nurturing to move prospects through the funnel and generate sales-ready leads.
              </p>
              <p>
                With verified contact data, structured outreach campaigns, and a focus on sales-ready leads, our services enhance productivity and shorten your sales cycle. You&apos;ll receive leads with genuine interest in your solutions.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-[#003366] hover:bg-[#002244] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-md transition-all hover:scale-[1.02]"
              >
                <span>Request Demand Generation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white group">
              <img
                src="/images/imgi_147_demand-fluence-logo.webp"
                alt="B2B Demand Generation Company"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="w-10 h-0.5 bg-[#003366] mx-auto mb-3" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
              Why choose us for demand generation?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {REASONS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="group relative bg-white hover:bg-gradient-to-br hover:from-[#001f44] hover:via-[#003366] hover:to-[#0a4d8c] rounded-2xl border border-gray-200/90 hover:border-[#003366] overflow-hidden p-7 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="relative z-10 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#eaf1f8] text-[#003366] flex items-center justify-center shrink-0 group-hover:bg-white/15 group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-bold text-[#002244] group-hover:text-white transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ServiceFaqTestimonials faqs={FAQS} />
    </div>
  );
}
