import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import CardHexOverlay from "@/components/CardHexOverlay";
import ServiceFaqTestimonials, { type ServiceFaq } from "@/components/ServiceFaqTestimonials";

export const metadata: Metadata = {
  title: "Process and Metrics Setup | DemandFluence",
  description:
    "Streamline your inside sales process with KPI frameworks, qualitative & quantitative assessments, and performance tracking.",
};

const METRICS_HIGHLIGHTS = [
  "Lead conversion rates & funnel velocity",
  "Sales cycle length reduction tracking",
  "Qualitative & quantitative rep assessments",
  "Course-correction & KPI governance",
];

const FAQS: ServiceFaq[] = [
  {
    q: "1. What is the importance of setting up sales metrics?",
    a: "Sales metrics help track performance, identify gaps, and enable data-driven decisions to improve lead generation and sales efficiency.",
  },
  {
    q: "2. How do you customize the process and metrics for my team?",
    a: "Our senior consultants analyze your current process and tailor metrics to your specific needs, ensuring they align with your sales goals.",
  },
  {
    q: "3. What are the key parameters for assessing my sales performance?",
    a: "We focus on metrics such as lead conversion rates, sales cycle length, and team productivity to measure and improve your inside sales performance.",
  },
  {
    q: "4. How does process and metrics setup contribute to course correction?",
    a: "By identifying performance gaps and areas for improvement, we help adjust your sales approach to boost efficiency and drive better results.",
  },
  {
    q: "5. How long does the process and metrics setup take?",
    a: "The setup timeline depends on your current sales process, but we work efficiently to implement tailored metrics and processes for quick results.",
  },
];

export default function ProcessAndMetricsSetupPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="Process and Metrics Setup"
        breadcrumbLabel="Services › Process and Metrics Setup"
        subtitle="A-grade plan with B-grade execution equals a B-grade plan. Streamline execution with measurable KPIs."
        backgroundImage="/images/process-metrics-setup.jpg"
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
                Process and Metrics Setup
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              <p>
                A plan is only as strong as the weakest link within its execution process. That&apos;s
                why every inside sales strategy needs a structured process check and review
                mechanism.
              </p>
              <p>
                For proper inside sales performance management and a repeatable lead generation
                engine, reps must measure their KPIs—combining qualitative and quantitative
                assessments at regular intervals.
              </p>
            </div>

            <div className="pt-1">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-[#003366] hover:bg-[#002244] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-md transition-all hover:scale-[1.02]"
              >
                <BarChart3 className="w-4 h-4" />
                <span>Begin Your Process Setup</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/process-metrics-setup.jpg"
                alt="Process and Metrics Setup"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>

        <article className="group relative bg-white hover:bg-gradient-to-br hover:from-[#001f44] hover:via-[#003366] hover:to-[#0a4d8c] rounded-2xl border border-gray-200/90 hover:border-[#003366] overflow-hidden p-7 sm:p-10 shadow-sm hover:shadow-2xl transition-all duration-300">
          <CardHexOverlay />
          <div className="relative z-10 space-y-5">
            <h3 className="text-xl sm:text-2xl font-bold text-[#002244] group-hover:text-white transition-colors">
              Enhance Inside Sales Performance with Strategic Metrics Setup
            </h3>
            <p className="text-sm sm:text-[15px] text-[#54595f] group-hover:text-blue-100/95 leading-relaxed transition-colors">
              &ldquo;That which gets measured improves.&rdquo; Our senior consultants help you set
              the right assessment parameters—supporting course correction, performance monitoring,
              and inside sales maturity.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {METRICS_HIGHLIGHTS.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl bg-[#f8fafc] group-hover:bg-white/10 border border-gray-200/80 group-hover:border-white/20 px-4 py-3 text-sm font-medium text-[#002244] group-hover:text-white transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#003366] group-hover:text-blue-200 shrink-0" />
                  <span>{item}</span>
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
