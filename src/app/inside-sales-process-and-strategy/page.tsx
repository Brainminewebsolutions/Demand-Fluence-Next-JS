import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass } from "lucide-react";
import PageHero from "@/components/PageHero";
import CardHexOverlay from "@/components/CardHexOverlay";
import ServiceFaqTestimonials, { type ServiceFaq } from "@/components/ServiceFaqTestimonials";

export const metadata: Metadata = {
  title: "Inside Sales Strategy & Training | DemandFluence",
  description:
    "Build a high-converting inside sales strategy—from revenue goals and reverse funnel analysis to channel mix, tools, and team execution.",
};

const STRATEGY_STEPS = [
  "Understand New-Business revenue goals",
  "Reverse funnel analysis to narrow down on number of leads required",
  "Define or Review Target Market Universe",
  "Define or Review sources and channels of approach",
  "Define the skills required",
  "Prescribe the appropriate technologies and tools",
  "Design the ultimate Plan of attack!",
];

const FAQS: ServiceFaq[] = [
  {
    q: "1. What is the inside sales process?",
    a: "Inside sales refers to the process of selling products or services remotely, typically through phone calls, emails, or virtual meetings.",
  },
  {
    q: "2. How do I define my inside sales strategy?",
    a: "A solid strategy focuses on lead generation, qualification, nurturing, and closing sales, while using tools and data to track performance.",
  },
  {
    q: "3. How can I improve my inside sales team's performance?",
    a: "Regular training, performance reviews, and ensuring your team has the right tools and strategies can lead to higher efficiency.",
  },
  {
    q: "4. What are common challenges in inside sales?",
    a: "Challenges include lead quality, poor follow-up, inefficient processes, and lack of alignment between sales and marketing.",
  },
  {
    q: "5. How do I measure the success of my inside sales strategy?",
    a: "Key metrics like conversion rates, customer acquisition costs, and sales pipeline health help measure success and areas for improvement.",
  },
];

export default function InsideSalesStrategyPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="Inside Sales Training Strategy"
        breadcrumbLabel="Services › Inside Sales Strategy"
        subtitle="Figure out the exact plan of attack—team structure, channel mix, tools, and funnel targets—before you scale."
        backgroundImage="/images/inside-sales-strategy.jpg"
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
                Inside Sales Training Strategy
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              <p className="font-semibold text-[#002244]">
                Should you throw a bomb or use a sniper? Resources are limited—so it&apos;s critical
                to figure out a proper plan of attack before you actually attack.
              </p>
              <p>
                Should you build a dedicated inside sales outreach team or let Sales handle it?
                In-house or outsource? Calling, email, or both? Which tools and technologies should
                you implement? Based on our understanding of your business, we help you design the
                optimal inside sales strategy.
              </p>
            </div>

            <div className="pt-1">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-[#003366] hover:bg-[#002244] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-md transition-all hover:scale-[1.02]"
              >
                <Compass className="w-4 h-4" />
                <span>Let&apos;s Connect Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/inside-sales-strategy.jpg"
                alt="Inside Sales Training Strategy"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>

        {/* 7-Step Plan */}
        <article className="group relative bg-white hover:bg-gradient-to-br hover:from-[#001f44] hover:via-[#003366] hover:to-[#0a4d8c] rounded-2xl border border-gray-200/90 hover:border-[#003366] overflow-hidden p-7 sm:p-10 shadow-sm hover:shadow-2xl transition-all duration-300">
          <CardHexOverlay />
          <div className="relative z-10 space-y-5">
            <h3 className="text-xl sm:text-2xl font-bold text-[#002244] group-hover:text-white transition-colors">
              From Recruitment to Delivery: A Strategized Plan
            </h3>
            <p className="text-sm text-[#54595f] group-hover:text-blue-100/95 leading-relaxed transition-colors">
              Unlike conventional consultants, we work alongside your team to build a flawless
              strategy and guide you past common pitfalls toward super-productive inside sales:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {STRATEGY_STEPS.map((step) => (
                <div
                  key={step}
                  className="flex items-start gap-2.5 rounded-xl bg-[#f8fafc] group-hover:bg-white/10 border border-gray-200/80 group-hover:border-white/20 px-4 py-3 text-sm font-medium text-[#002244] group-hover:text-white transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#003366] group-hover:text-blue-200 shrink-0 mt-0.5" />
                  <span>{step}</span>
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
