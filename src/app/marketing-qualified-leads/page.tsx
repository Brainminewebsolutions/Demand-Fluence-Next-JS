import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FileText,
  Layers,
  Network,
  UserCheck,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import CardHexOverlay from "@/components/CardHexOverlay";
import ServiceEnquirySection from "@/components/ServiceEnquirySection";
import ServiceFaqTestimonials, { type ServiceFaq } from "@/components/ServiceFaqTestimonials";

export const metadata: Metadata = {
  title: "Marketing Qualified Leads (MQL) Services | DemandFluence",
  description:
    "Generate high-quality Marketing Qualified Leads (MQLs) matched to your ICP using behavioral scoring, content mapping, and multi-channel engagement.",
};

const MQL_FEATURES = [
  {
    title: "Comprehensive Lead Profiling",
    icon: UserCheck,
    description:
      "We create detailed profiles for every marketing qualified lead, ensuring each prospect aligns with your target customer profile before it ever reaches your sales team.",
  },
  {
    title: "Behavioral Scoring Techniques",
    icon: Activity,
    description:
      "We assess engagement levels using advanced behavioral scoring. By analyzing online actions and content interactions, we prioritize leads showing genuine buying intent.",
  },
  {
    title: "Strategic Content Mapping",
    icon: FileText,
    description:
      "We map content to each stage of the buyer's journey, nurturing marketing qualified leads with the right information at the right time to guide them smoothly through the funnel.",
  },
  {
    title: "Multi-Channel Engagement",
    icon: Network,
    description:
      "We engage marketing qualified leads across email, social media, and other key channels—keeping your brand visible and your pipeline active.",
  },
  {
    title: "Lead Scoring Refinement",
    icon: Layers,
    description:
      "Our dynamic lead scoring models are continuously updated with real-time data and feedback, so your sales team always focuses on the most promising opportunities.",
  },
  {
    title: "Real-Time Analytics and Reporting",
    icon: BarChart3,
    description:
      "Our platform delivers real-time analytics on marketing qualified lead performance, giving you full visibility into campaign effectiveness and ROI.",
  },
];

const MQL_FAQS: ServiceFaq[] = [
  {
    q: "What is a Marketing Qualified Lead (MQL)?",
    a: "An MQL is a lead who has shown interest in your product or service through specific actions, making them more likely to become a customer than a cold contact.",
  },
  {
    q: "How do MQLs differ from Sales Qualified Leads (SQLs)?",
    a: "MQLs have engaged with marketing content but may not yet be ready to buy. SQLs have shown stronger purchase intent and are ready for direct sales outreach.",
  },
  {
    q: "What criteria define a marketing qualified lead?",
    a: "Common criteria include demographic fit, content engagement levels, and specific behaviors such as downloading a resource, attending a webinar, or visiting key pages.",
  },
  {
    q: "How does DemandFluence convert MQLs into SQLs?",
    a: "Through automated email campaigns, targeted content, and lead scoring, we keep MQLs engaged and informed until they are genuinely sales-ready.",
  },
  {
    q: "How can I increase the number of MQLs I generate?",
    a: "Start with targeted content, optimized lead capture forms, and structured lead nurturing campaigns aligned to your buyer's journey.",
  },
  {
    q: "What does DemandFluence do to generate MQLs?",
    a: "We use targeted outreach, content marketing, and advanced analytics to attract and identify leads that are more likely to convert.",
  },
  {
    q: "How does DemandFluence measure MQL campaign success?",
    a: "We track KPIs including conversion rates, engagement metrics, and cost per lead (CPL), with detailed reports that demonstrate ROI.",
  },
  {
    q: "What mistakes should be avoided when managing MQLs?",
    a: "Avoid premature handoff to sales, neglecting nurture campaigns, and misalignment between marketing and sales teams.",
  },
];

export default function MarketingQualifiedLeadsPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="Marketing Qualified Leads"
        breadcrumbLabel="Services › Marketing Qualified Leads"
        subtitle="Expose your sales team only to prospects who match your ICP and are genuinely ready to engage."
        backgroundImage="/images/marketing-qualified-leads.jpg"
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
                Marketing Qualified Leads
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              <p>
                Still relying on a contact form to capture leads? That&apos;s only the beginning.
                Many potential buyers search for your services but never find your page—and those
                who do fill out a form are often too early in the buying cycle or not the right fit
                at all.
              </p>
              <p>
                The real challenge is exposing your sales team only to prospects who are ready.
                That&apos;s what identifying a marketing qualified lead is all about—and that&apos;s
                exactly what we do at DemandFluence.
              </p>
              <p>
                DemandFluence builds custom MQL generation strategies tailored to your business
                goals and buyer profile, ensuring every MQL represents a real pipeline milestone.
              </p>
            </div>

            <div className="space-y-2 pt-1">
              {[
                "High-quality leads that match your ICP",
                "Internal analysis to redefine what an MQL looks like for your business",
                "Focus on generating more profitable MQLs, not just more leads",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm font-medium text-[#002244]">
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
                <span>Talk to Our Experts</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/marketing-qualified-leads.jpg"
                alt="Marketing Qualified Leads Services"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>

        {/* 6 MQL Methodologies */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="w-10 h-0.5 bg-[#003366] mx-auto mb-3" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
              Maximize Productivity with High-Quality MQLs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MQL_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <article
                  key={feat.title}
                  className="group relative bg-white hover:bg-gradient-to-br hover:from-[#001f44] hover:via-[#003366] hover:to-[#0a4d8c] rounded-2xl border border-gray-200/90 hover:border-[#003366] overflow-hidden p-7 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  <CardHexOverlay />
                  <div className="relative z-10">
                    <div className="w-11 h-11 rounded-xl bg-[#eaf1f8] text-[#003366] flex items-center justify-center mb-4 group-hover:bg-white/15 group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[#002244] group-hover:text-white mb-2.5 transition-colors">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-[#54595f] group-hover:text-blue-100/95 leading-relaxed transition-colors">
                      {feat.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ServiceEnquirySection formName="Marketing Qualified Leads" />

      <ServiceFaqTestimonials faqs={MQL_FAQS} />
    </div>
  );
}
