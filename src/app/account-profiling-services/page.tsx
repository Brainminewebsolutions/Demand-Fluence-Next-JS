import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  Clock,
  Network,
  Target,
  Users,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import CardHexOverlay from "@/components/CardHexOverlay";
import ServiceFaqTestimonials, { type ServiceFaq } from "@/components/ServiceFaqTestimonials";

export const metadata: Metadata = {
  title: "B2B Account Profiling Services | DemandFluence",
  description:
    "Deep B2B account profiling intelligence: org charts, decision-maker mapping, business goals, pain points, and budget insights.",
};

const INSIGHTS = [
  { title: "Target account org map", icon: Network },
  { title: "Decision makers", icon: Users },
  { title: "Business goals", icon: Target },
  { title: "Needs and pain points", icon: AlertCircle },
  { title: "Challenges", icon: Building2 },
  { title: "Budget and time constraints", icon: Clock },
];

const FAQS: ServiceFaq[] = [
  {
    q: "What are B2B account profiling services?",
    a: "Account profiling services involve analyzing and organizing information about potential clients or leads to create detailed profiles. This helps businesses understand their target audience better and tailor their marketing strategies accordingly.",
  },
  {
    q: "Why is account profiling important for my business?",
    a: "Account profiling is essential as it allows businesses to identify key characteristics of their ideal customers, leading to more effective marketing strategies, improved lead generation, and enhanced customer engagement.",
  },
  {
    q: "How does DemandFluence conduct B2B account profiling?",
    a: "DemandFluence uses a combination of data analysis, market research, and customer insights to create comprehensive profiles including organizational structure, buying behavior, and engagement patterns.",
  },
  {
    q: "What industries can benefit from B2B account profiling services?",
    a: "Account profiling services benefit technology, SaaS, finance, healthcare, and enterprise services by helping sales teams understand key accounts and optimize outreach.",
  },
  {
    q: "How long does it take to see results from account profiling?",
    a: "Generally, businesses start seeing improved targeting and engagement within a few weeks of implementing the account profiles.",
  },
  {
    q: "Can DemandFluence customize account profiling services for my specific needs?",
    a: "Yes, DemandFluence offers customizable B2B account profiling services tailored to your business objectives and target audience.",
  },
];

export default function AccountProfilingServicesPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="Account Profiling Services"
        breadcrumbLabel="Services › Account Profiling Services"
        subtitle="Position your business more effectively with deep account intelligence, org charts, and stakeholder mapping."
        backgroundImage="/images/account-profiling-services.jpg"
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
                B2B Account Profiling
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              <p className="font-semibold text-[#002244]">
                Position Your Business More Effectively with Account Profiling Intelligence!
              </p>
              <p>
                Selling to large enterprises is a totally different ball game compared to targeting
                small or medium businesses. High-end B2B deals involve multiple decision-makers,
                each with a distinct role and stake in the buying cycle.
              </p>
              <p>
                Before you approach any prospect with a powerful sales pitch, you need detailed
                intelligence about their organization charts, priorities, and pain points.
                That&apos;s exactly what our account profilers deliver.
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-[#003366] hover:bg-[#002244] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-md transition-all hover:scale-[1.02]"
              >
                <span>Explore Profiling Services Today</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/account-profiling-services.jpg"
                alt="B2B Account Profiling Services"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>

        {/* Key Insights Grid */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="w-10 h-0.5 bg-[#003366] mx-auto mb-3" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
              Key Insights with Our Account Profiling Services
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INSIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="group relative bg-white hover:bg-gradient-to-br hover:from-[#001f44] hover:via-[#003366] hover:to-[#0a4d8c] rounded-2xl border border-gray-200/90 hover:border-[#003366] overflow-hidden p-7 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  <CardHexOverlay />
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
