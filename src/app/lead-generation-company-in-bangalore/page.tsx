import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Globe2,
  ShieldCheck,
  BadgeDollarSign,
  CalendarCheck,
  Badge,
  Megaphone,
  Rocket,
  Target,
  Laptop,
  Layers,
  Magnet,
  Crosshair,
  TrendingUp,
  Filter,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import CardHexOverlay from "@/components/CardHexOverlay";
import ServiceFaqTestimonials, { type ServiceFaq } from "@/components/ServiceFaqTestimonials";

export const metadata: Metadata = {
  title: "B2B Lead Generation Company in Bangalore | DemandFluence",
  description:
    "B2B lead generation company in Bangalore delivering high-quality leads through targeted outreach, data-driven strategies, and personalized nurturing campaigns.",
};

const REASONS = [
  { title: "Qualified Leads", icon: Target },
  { title: "Expertise", icon: Award },
  { title: "High-quality verified data", icon: CheckCircle2 },
  { title: "Multinational coverage", icon: Globe2 },
  { title: "Source authenticity assured", icon: ShieldCheck },
  { title: "Cost-effective pricing", icon: BadgeDollarSign },
];

const FAQS: ServiceFaq[] = [
  {
    q: "1. What is B2B Lead Generation?",
    a: "B2B lead generation services identify and attract qualified decision-makers, build brand awareness, and create a pipeline of sales-ready leads through targeted outreach, content marketing, and multi-channel campaigns.",
  },
  {
    q: "2. How do you ensure lead quality?",
    a: "We use advanced filtering techniques to identify decision-makers, verify their roles and authority, and ensure contact data is current. Our outreach specialists engage prospects who match your target criteria before delivering them as meeting-ready leads.",
  },
  {
    q: "3. What makes your lead generation different from appointment setting?",
    a: "Lead generation focuses on building awareness and interest through content, SEO, paid campaigns, and nurturing. Appointment setting focuses on securing meetings and demos. We often work together - lead generation fills the pipeline, appointment setting converts it into meetings.",
  },
  {
    q: "4. How many leads can I expect?",
    a: "Our lead generation services are scalable and tailored to your goals. We work with you to establish KPIs and deliver a consistent flow of qualified leads based on your industry, product complexity, and target personas.",
  },
  {
    q: "5. What information do you need to get started?",
    a: "We require your Ideal Customer Profile (ICP), target industries, persona details, product/service offerings, and call-to-value messaging. The more specific you are, the better results we can deliver.",
  },
];

export default function BangaloreLeadGenPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="B2B Lead Generation Company in Bangalore"
        breadcrumbLabel="Services › B2B Lead Generation in Bangalore"
        subtitle="Generating high-quality leads through targeted outreach and data-driven strategies in Bangalore's vibrant business ecosystem."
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
                B2B Lead Generation Company in Bangalore
              </h2>
            </div>
            <div className="space-y-4 text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              <p>
                Need more qualified leads on your calendar? Our B2B lead generation services in Bangalore are designed to help sales teams book high-quality meetings with decision-makers faster.
              </p>
              <p>
                Imagine having a dedicated team that handles prospect identification, audience targeting, and multi-channel campaigns so your sales team can focus on closing deals. Our lead generation process includes strategic content creation, SEO optimization, paid advertising, and lead nurturing to move prospects through the funnel and generate sales-ready leads.
              </p>
              <p>
                With verified contact data, structured outreach campaigns, and a focus on sales-ready leads, our services enhance productivity and shorten your sales cycle. You&apos;ll receive leads with genuine interest in your solutions.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white group">
              <img
                src="/images/imgi_147_demand-fluence-logo.webp"
                alt="B2B Lead Generation Company in Bangalore"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      <div>
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="w-10 h-0.5 bg-[#003366] mx-auto mb-3" />
          <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
            Why choose us for lead generation in Bangalore?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Reach Qualified Decision-Makers",
              icon: Crosshair,
              description:
                "Save time by avoiding low-value leads. We target your ideal decision-makers and run precise campaigns to deliver prospects actively seeking your solutions.",
              cta: "Maximize Reach",
              href: "/data-services",
              image: "/images/b2b-target-database.png",
              imageFirst: true,
            },
            {
              title: "Drive More Conversions",
              icon: TrendingUp,
              description:
                "We build you a predictable sales pipeline with prospects ready to engage, improving conversion efficiency.",
              cta: "Apply Now",
              href: "/contact-us",
              image: "/images/b2b-coordinating-leads.png",
              imageFirst: false,
            },
            {
              title: "Qualifying Opportunities",
              icon: Filter,
              description:
                "With strategic B2B lead generation in Bangalore, we engage, qualify, and nurture prospects based on their requirements, intent, and potential business value.",
              cta: "Get Started",
              href: "/contact-us",
              image: "/images/b2b-design-campaign.png",
              imageFirst: true,
            },
          ].map((item) => (
            <article key={item.title} className="bg-white rounded-2xl border border-gray-200/90 overflow-hidden p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
              <h3 className="text-base font-bold text-[#002244] mb-2">{item.title}</h3>
              <p className="text-sm text-[#54595f] leading-relaxed">{item.description}</p>
              <Link
                href={item.href}
                className="inline-flex items-center gap-1 mt-3 text-sm font-medium text-[#003366] hover:underline"
              >
                {item.cta} <ArrowRight className="w-3 h-3" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}