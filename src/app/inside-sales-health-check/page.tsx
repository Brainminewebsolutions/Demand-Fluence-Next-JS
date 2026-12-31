import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ArrowRight, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import CardHexOverlay from "@/components/CardHexOverlay";
import ServiceFaqTestimonials, { type ServiceFaq } from "@/components/ServiceFaqTestimonials";

export const metadata: Metadata = {
  title: "Inside Sales Health Check | DemandFluence",
  description:
    "Identify inside sales funnel gaps, benchmark performance, and define actionable KPIs with DemandFluence's Inside Sales Health Check package.",
};

const ASSESSMENT_AREAS = [
  "How you are generating leads today",
  "Current funnel stage & conversion velocity",
  "Bottlenecks and operational challenges",
  "Actionable KPIs for sustainable improvement",
];

const FAQS: ServiceFaq[] = [
  {
    q: "1. What does an Inside Sales Health Check involve?",
    a: "It assesses your current inside sales process, identifies gaps, and offers actionable insights for improvement.",
  },
  {
    q: "2. How will the health check benefit my sales team?",
    a: "By identifying inefficiencies, it helps optimize processes, enhance lead generation, and improve conversion rates.",
  },
  {
    q: "3. How long does the Inside Sales Health Check take?",
    a: "The timeline depends on your current process, but it typically takes a few days to complete the assessment.",
  },
  {
    q: "4. What areas of my sales process will be evaluated?",
    a: "We evaluate lead generation, sales stages, challenges, pain points, and overall performance metrics.",
  },
  {
    q: "5. What outcomes can I expect from the health check?",
    a: "You will receive a clear action plan with strategies to address weaknesses and enhance your inside sales efficiency.",
  },
];

export default function InsideSalesHealthCheckPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="Inside Sales Health Check"
        breadcrumbLabel="Services › Inside Sales Health Check"
        subtitle="Pinpoint funnel bottlenecks, benchmark your inside sales performance, and unlock sustainable pipeline growth."
        backgroundImage="/images/inside-sales-health-check.jpg"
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
                Inside Sales Health Check
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              <p className="font-semibold text-[#002244]">
                Inside Sales Health Check Package — Is it getting difficult to get through the
                inside sales funnel?
              </p>
              <p>
                We can help you find out the root cause, identify the gaps, and measure performance
                through a reliable inside sales health check framework so that you can overcome
                shortcomings.
              </p>
              <p>
                Before scaling outreach, it is essential to examine each step in your funnel and map
                out exactly where you are going with the current process.
              </p>
            </div>

            <div className="pt-1">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-[#003366] hover:bg-[#002244] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-md transition-all hover:scale-[1.02]"
              >
                <Activity className="w-4 h-4" />
                <span>Contact Our Team</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/inside-sales-health-check.jpg"
                alt="Inside Sales Health Check"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>

        {/* Evaluation Card */}
        <article className="group relative bg-white hover:bg-gradient-to-br hover:from-[#001f44] hover:via-[#003366] hover:to-[#0a4d8c] rounded-2xl border border-gray-200/90 hover:border-[#003366] overflow-hidden p-7 sm:p-10 shadow-sm hover:shadow-2xl transition-all duration-300">
          <CardHexOverlay />
          <div className="relative z-10 space-y-5">
            <h3 className="text-xl sm:text-2xl font-bold text-[#002244] group-hover:text-white transition-colors">
              Tailored Inside Sales Evaluation for Better Results
            </h3>
            <p className="text-sm sm:text-[15px] text-[#54595f] group-hover:text-blue-100/95 leading-relaxed transition-colors">
              Our team helps you find out the gaps in your current inside sales process using
              proven benchmarking methods custom-defined for your business—highlighting KPIs to
              direct sustainable performance improvement.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {ASSESSMENT_AREAS.map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-2.5 rounded-xl bg-[#f8fafc] group-hover:bg-white/10 border border-gray-200/80 group-hover:border-white/20 px-4 py-3 text-sm font-medium text-[#002244] group-hover:text-white transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#003366] group-hover:text-blue-200 shrink-0" />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>
        </article>
      </section>

      <ServiceFaqTestimonials faqs={FAQS} />
    </div>
  );
}
