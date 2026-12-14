import type { Metadata } from "next";
import Link from "next/link";
import { Quote, ShieldCheck } from "lucide-react";
import PageHero from "@/components/PageHero";
import StatsCtaSection from "@/components/StatsCtaSection";
import { AnimatedMiniBars, ApproachGrid } from "./ApproachPillars";

export const metadata: Metadata = {
  title: "How We Succeed | DemandFluence",
  description:
    "Discover how DemandFluence crafts tailored B2B lead generation campaigns using a sniper approach, process discipline, engaging content, and multi-channel outreach.",
};

const TESTIMONIALS = [
  {
    role: "Senior Vice President",
    company:
      "A leading IT consulting and software solutions company providing ERP, Cloud, and Managed Services",
    quote:
      "I found the team to be committed to Demand Generation. They have a deep understanding of the market and what makes a lead turn into a deal. What I liked best was the transparent approach to work with the client, which helped us in understanding their process, allowing us to give feedback and thus achieving the goals.",
  },
  {
    role: "Senior Marketing Manager",
    company:
      "A leading B2B SaaS company providing enterprise collaboration, productivity, and digital transformation solutions",
    quote:
      "We are one of the oldest clients at DemandFluence who has consistently leveraged their appointment setting and lead generation services. Team is composed of business-savvy folks, systematic right from ideation to post-event support.",
  },
];

export default function HowWeSucceedPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      {/* Section 1: Hero */}
      <PageHero
        title="How we succeed"
        breadcrumbLabel="How we succeed"
        subtitle="Precision targeting, disciplined processes, and multi-channel outreach built for measurable B2B pipeline."
        backgroundImage="/images/imgi_47_How-we-succeed-1.webp"
      />

      {/* Section 2: Lead Generation — The Heart and Soul */}
      <section className="max-w-7xl mx-auto px-4 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Layered Photos + Dotted Circle Accent */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-start">
            <div className="relative w-full max-w-lg pb-10 sm:pb-14 sm:pl-10">
              {/* Decorative dotted circle */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-6 -right-4 w-32 h-32 rounded-full border-4 border-dotted border-[#0a4d8c]/35 pointer-events-none"
              />
              {/* Main Image 1 */}
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/imgi_11_fancy-image-41.webp"
                  alt="DemandFluence campaign strategists reviewing client growth plan"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              {/* Main Image 2 (overlapping inset) */}
              <div className="relative sm:absolute sm:left-0 sm:bottom-0 mt-4 sm:mt-0 w-full sm:w-56 md:w-64 z-20 rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-white group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/imgi_12_fancy-image-42.webp"
                  alt="Team collaborating on B2B lead generation workflow"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Right Copy + Guarantee + Animated Mini Progress Bars */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="w-10 h-0.5 bg-[#003366] mb-3" />
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0a4d8c] mb-2">
                LEAD GENERATION
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#002244] leading-tight">
                The Heart and Soul of Crafting Perfect Solutions
              </h2>
            </div>

            <p className="text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              At DemandFluence, everything starts with the basics: crafting a campaign tailored to
              your needs to carve out perfect solutions. By deeply understanding your target
              audience, we create personalized strategies that effectively capture their interest
              and address their specific needs. This meticulous attention to detail and
              customer-centric approach establishes the foundation for building strong, long-lasting
              customer relationships.
            </p>

            {/* Guarantee Callout */}
            <div className="flex items-start gap-3 rounded-xl bg-white border border-[#003366]/15 p-4 shadow-xs">
              <ShieldCheck className="w-5 h-5 text-[#003366] shrink-0 mt-0.5" />
              <p className="text-sm font-semibold text-[#002244]">
                Delivering results — and if it ever doesn&apos;t happen, we refund 100% money back.
              </p>
            </div>

            <AnimatedMiniBars />
          </div>
        </div>
      </section>

      {/* Section 3: 4 Core Approach Cards */}
      <section className="max-w-7xl mx-auto px-4 pb-16 sm:pb-20">
        <ApproachGrid />
      </section>

      {/* Section 4: Shared Animated Counters + Floating CTA */}
      <StatsCtaSection />

      {/* Section 5: Testimonials */}
      <section className="max-w-7xl mx-auto px-4 py-14 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="w-10 h-0.5 bg-[#003366] mb-3" />
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0a4d8c] mb-1.5">
              OUR TESTIMONIALS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
              What they&apos;re talking about us ?
            </h2>
          </div>
          <Link
            href="/#testimonials"
            className="self-start sm:self-auto bg-[#111827] hover:bg-black text-white text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-lg transition-colors"
          >
            VIEW MORE
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.role}
              className="bg-white rounded-2xl border border-gray-200/90 overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              <div className="bg-[#eef3f8] px-6 py-5 border-b border-gray-200/80 text-center">
                <h3 className="text-base font-bold text-[#002244]">{item.role}</h3>
                <p className="text-xs text-[#54595f] mt-1 leading-relaxed">{item.company}</p>
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-center text-center">
                <Quote className="w-6 h-6 text-[#0a4d8c]/40 mx-auto mb-3" />
                <p className="text-sm text-[#54595f] leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
