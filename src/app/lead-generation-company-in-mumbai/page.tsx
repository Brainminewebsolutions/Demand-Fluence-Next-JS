import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, Magnet, Megaphone, Rocket, Target } from "lucide-react";
import PageHero from "@/components/PageHero";
import CardHexOverlay from "@/components/CardHexOverlay";
import ServiceEnquirySection from "@/components/ServiceEnquirySection";
import ServiceFaqTestimonials, { type ServiceFaq } from "@/components/ServiceFaqTestimonials";

export const metadata: Metadata = {
  title: "Lead Generation Company in Mumbai | DemandFluence",
  description:
    "B2B lead generation company in Mumbai delivering both lead volume and quality through omni-channel outreach, BANT qualification, and personalized nurturing.",
};

const PROCESS_STEPS = [
  {
    title: "Identifying the Target Audience",
    icon: Target,
    description:
      "Define the client's ideal customer profile and use insights from past customers, analytics, and CRM data.",
  },
  {
    title: "Creating a Lead Magnet or Offer",
    icon: Magnet,
    description:
      "Develop a compelling reason to engage—free consultations, downloadable guides, trials, or webinars aligned with buyer pain points.",
  },
  {
    title: "Setting Up Lead Capture Channels",
    icon: Layers,
    description:
      "Leverage an omni-channel mix of landing pages, LinkedIn outreach, cold email, paid ads (Google, Meta, LinkedIn), and SEO content.",
  },
  {
    title: "Launching Campaigns",
    icon: Rocket,
    description:
      "Run targeted campaigns with personalized messaging and continuously optimize via A/B testing across audiences and creatives.",
  },
  {
    title: "Qualifying and Nurturing Leads",
    icon: Megaphone,
    description:
      "Filter out non-relevant leads using BANT criteria and nurture qualified prospects with email sequences, calls, and retargeting.",
  },
];

const ESSENTIAL_STEPS = [
  {
    num: "01",
    title: "Establish Your Ideal Customer Profile",
    description:
      "Identify who you want to target by analyzing industry, role, pain points, and goals—creating a focused ICP that attracts high-converting leads.",
  },
  {
    num: "02",
    title: "Execute Multi-Channel Marketing Strategies",
    description:
      "Opportunities reside in many places. Leverage a multi-channel marketing strategy that capitalizes on prospects across every relevant source.",
  },
  {
    num: "03",
    title: "Nurture Leads with Personalized Content",
    description:
      "Build trust once you've captured attention. Stay connected with content that speaks directly to buyer requirements and challenges.",
  },
];

const INDUSTRIES = ["IT & Software", "SaaS", "Manufacturing", "Healthcare", "EdTech", "Professional Services"];

const MUMBAI_FAQS: ServiceFaq[] = [
  {
    q: "What do you mean by B2B lead generation?",
    a: "It involves driving leads and converting opportunities into paying clients to build long-lasting relationships and sustainable business.",
  },
  {
    q: "How do I get started with B2B lead generation?",
    a: "Connect with a reliable lead generation agency in Mumbai like us, discuss your needs and objectives, and focus on your core business while we keep your pipeline full with quality leads.",
  },
  {
    q: "How long does it take to generate B2B leads?",
    a: "The duration depends on competition, brand authority, and current positioning. With consistent efforts, outcomes begin flowing in a reasonably short time.",
  },
  {
    q: "What B2B lead generation services in Mumbai do you offer?",
    a: "Our comprehensive support includes everything from initial strategic conceptualization to nurturing leads and handing them over to your sales team.",
  },
];

export default function MumbaiLeadGenPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="B2B Lead Generation Company in Mumbai"
        breadcrumbLabel="Services › B2B Lead Generation in Mumbai"
        subtitle="Generating both lead volume and lead quality so your Mumbai sales team spends more time closing deals."
        backgroundImage="/images/imgi_52_imgi_12_About-image-scaled-1-1379x1536-1.webp"
      />

      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16 space-y-16">
        <div className="bg-white rounded-2xl border border-gray-200/90 p-7 sm:p-10 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <div className="w-10 h-0.5 bg-[#003366]" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
              Mastering Lead Generation Since 2007
            </h2>
            <p className="text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              As a leading B2B lead generation agency in Mumbai, we acknowledge the task demands a
              strategic approach that values both volume and quality. Accordingly, while generating
              lead quantity, we also produce quality leads that ensure your sales team spends more
              time closing deals than chasing them.
            </p>
          </div>
          <Link
            href="/contact-us"
            className="shrink-0 inline-flex items-center gap-2 bg-[#003366] hover:bg-[#002244] text-white font-semibold text-sm px-6 py-3.5 rounded-full shadow-md transition-all hover:scale-[1.02]"
          >
            <span>Contact us to know more</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 5-Step Process */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="w-10 h-0.5 bg-[#003366] mx-auto mb-3" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
              How We Generate Leads for Our Clients?
            </h2>
            <p className="text-sm text-[#54595f] mt-2">
              We adhere to a well-defined, repeatable process built for Mumbai&apos;s competitive
              B2B market.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.title}
                  className="group relative bg-white hover:bg-gradient-to-br hover:from-[#001f44] hover:via-[#003366] hover:to-[#0a4d8c] rounded-2xl border border-gray-200/90 hover:border-[#003366] overflow-hidden p-7 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  <CardHexOverlay />
                  <div className="relative z-10">
                    <div className="w-11 h-11 rounded-xl bg-[#eaf1f8] text-[#003366] flex items-center justify-center mb-4 group-hover:bg-white/15 group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[#002244] group-hover:text-white mb-2.5 transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#54595f] group-hover:text-blue-100/95 leading-relaxed transition-colors">
                      {step.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* 3 Essential Steps + Industries */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl font-bold text-[#002244] mb-4">
              3 Essential Steps for Optimal Results
            </h2>
            {ESSENTIAL_STEPS.map((s) => (
              <div
                key={s.title}
                className="bg-white rounded-2xl border border-gray-200 p-6 flex items-start gap-4 shadow-xs"
              >
                <span className="text-2xl font-bold text-[#003366] shrink-0">{s.num}</span>
                <div>
                  <h3 className="text-base font-bold text-[#002244] mb-1">{s.title}</h3>
                  <p className="text-sm text-[#54595f] leading-relaxed">{s.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200 p-7 sm:p-8 shadow-xs flex flex-col justify-center">
            <h2 className="text-2xl font-bold text-[#002244] mb-3">Industries We Serve</h2>
            <p className="text-sm text-[#54595f] leading-relaxed mb-5">
              We deliver high-quality B2B leads tailored to the unique needs of growth-focused
              industries across Mumbai and India:
            </p>
            <div className="grid grid-cols-2 gap-3">
              {INDUSTRIES.map((ind) => (
                <div
                  key={ind}
                  className="flex items-center gap-2 rounded-lg bg-[#f4f6f9] px-3 py-2.5 text-xs font-semibold text-[#002244]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#003366] shrink-0" />
                  <span>{ind}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ServiceEnquirySection
        heading="Ready to Boost Conversions? Partner with Mumbai's Top B2B Lead Experts!"
        formName="Lead Generation Mumbai"
      />

      <ServiceFaqTestimonials faqs={MUMBAI_FAQS} />
    </div>
  );
}
