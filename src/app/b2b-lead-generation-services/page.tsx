import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Crosshair,
  Database,
  Filter,
  MessageSquare,
  TrendingUp,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import CardHexOverlay from "@/components/CardHexOverlay";
import ServiceEnquirySection from "@/components/ServiceEnquirySection";
import ServiceFaqTestimonials, { type ServiceFaq } from "@/components/ServiceFaqTestimonials";

export const metadata: Metadata = {
  title: "B2B Lead Gen Companies & Services | Sales Lead Generation | DemandFluence",
  description:
    "Certified B2B lead generation company in India helping businesses in Pune, Mumbai, and globally connect with decision-makers and close more deals.",
};

const ALTERNATING_PILLARS = [
  {
    title: "Struggling to Generate Leads? We Have a Solution!",
    description:
      "As a business, we understand how challenging it can be to generate leads—and by leads, we mean quality leads that are hard to come by! That's precisely why DemandFluence, a trusted lead generation agency in India, steps in. Our decades of cumulative experience, evolving expertise, and proven track record in B2B lead-gen say it all about our credibility.",
    cta: "Start A Conversation",
    href: "/contact-us",
    image: "/images/struggling-leads.png",
    imageFirst: true,
  },
  {
    title: "Investing More Time and Thought",
    description:
      "Our experts spend a considerable amount of time and thought while planning lead-gen campaigns and strategies for your business. It involves understanding your business and identifying what will work best in your case.",
    cta: "Reach Out To Us",
    href: "/contact-us",
    image: "/images/b2b-investing-time.png",
    imageFirst: false,
  },
  {
    title: "Custom Quality Lead Generation",
    description:
      "We don't focus on random targeting—we deliver focused lead generation, including quality leads with a high conversion potential. Our experts ensure sharp, concise, and effective communication to capture the attention of potential buyers of your offerings.",
    cta: "Convert Leads Today",
    href: "/contact-us",
    image: "/images/b2b-custom-quality.png",
    imageFirst: true,
  },
  {
    title: "Tapping into New Opportunities",
    description:
      "As one of the reliable B2B lead gen companies, we don't merely focus on leads—we focus on opportunities. Our specialists work closely with your experts to explore more business opportunities, helping you broaden your marketing network and outreach.",
    cta: "Target the Right Audience",
    href: "/contact-us",
    image: "/images/b2b-tapping-opportunities.png",
    imageFirst: false,
  },
];

const OPPORTUNITY_CARDS = [
  {
    title: "Reach Qualified Decision-Makers",
    icon: Crosshair,
    description:
      "Save time by avoiding low-value leads. We target your ideal decision-makers and run precise campaigns to deliver prospects actively seeking your solutions.",
  },
  {
    title: "Drive More Conversions",
    icon: TrendingUp,
    description:
      "We build you a predictable sales pipeline with prospects ready to engage, improving conversion efficiency.",
  },
  {
    title: "Qualifying Opportunities",
    icon: Filter,
    description:
      "With strategic B2B lead generation in India, we engage, qualify, and nurture prospects based on their requirements, intent, and potential business value.",
  },
  {
    title: "Generating Sales Opportunities",
    icon: CalendarCheck,
    description:
      "As one of the B2B lead generation companies in Pune, we help businesses connect with qualified decision-makers, generate sales conversations, and create opportunities for sustainable growth.",
  },
];

const SERVICE_BLOCKS = [
  {
    title: "Create a Perfect Target Database",
    description:
      "We strengthen your lead-gen foundation by creating a solid, curated target database that includes only those who could be genuinely interested in your offerings.",
    cta: "Maximize Reach",
    href: "/data-services",
    image: "/images/b2b-target-database.png",
    imageFirst: true,
  },
  {
    title: "Catch Your Prospects Through Multiple Channels",
    description:
      "Our lead-gen specialists do not target a single channel—we leverage search engines, email, calling, and social media effectively and productively.",
    cta: "Apply Now",
    href: "/contact-us",
    image: "/images/b2b-coordinating-leads.png",
    imageFirst: false,
  },
  {
    title: "Design a Powerful B2B Lead Gen Campaign",
    description:
      "Campaigns are the soul of every lead-gen drive. We customize every campaign to suit your business needs, monitor progress continuously, and realign strategy based on outcomes.",
    cta: "Join Us Now",
    href: "/contact-us",
    image: "/images/b2b-design-campaign.png",
    imageFirst: true,
  },
  {
    title: "Generate and Nurture Your Leads",
    description:
      "We do not just generate leads—we nurture and hand-hold them throughout their journey until your sales team takes over, keeping their interest alive.",
    cta: "Get Started Today",
    href: "/contact-us",
    image: "/images/b2b-nurture-leads.png",
    imageFirst: false,
  },
];

const HOW_WE_DELIVER = [
  {
    title: "Data-driven Research",
    icon: Database,
    description:
      "We identify and qualify your ideal prospects, reaching the right influencers and decision-makers who match your solution.",
  },
  {
    title: "Build Messaging That Converts",
    icon: MessageSquare,
    description:
      "We create messages that match your buyers' challenges, converting cold prospects into warm and highly responsive leads.",
  },
  {
    title: "Execute With SMART Outreach",
    icon: Crosshair,
    description:
      "Our SMART outreach uses research, personalization, and value messaging to reach the right prospects—driving higher engagement and better conversions.",
  },
  {
    title: "Book Meetings With Decision-Makers",
    icon: CalendarCheck,
    description:
      "We secure real decision-maker appointments, helping your team focus on meaningful sales conversations.",
  },
];

const FAQS: ServiceFaq[] = [
  {
    q: "What is B2B lead generation?",
    a: "B2B lead generation is the process of finding and attracting other businesses that are likely to buy your product or service, then converting them into qualified sales prospects focused on decision-makers with the need, budget, and authority to buy.",
  },
  {
    q: "How much does B2B lead generation cost?",
    a: "The actual cost per lead depends on the number of leads achieved via a particular campaign. Analyzing the campaign regularly helps determine the cost.",
  },
  {
    q: "How to identify good leads?",
    a: "Key factors include defining the ideal customer profile, using lead scoring, tracking content engagement, prioritizing warm leads, using intent data, and leveraging analytics.",
  },
  {
    q: "How long does it take to drive leads?",
    a: "The time required depends on competition, content effectiveness, audience responsiveness, and market opportunities. Consistency and focused efforts matter.",
  },
  {
    q: "How to generate high-quality leads?",
    a: "Generating high-quality leads demands defining your audience, targeting multiple channels, identifying decision-makers, producing immersive content, automating repetitive tasks, and aligning sales and marketing.",
  },
  {
    q: "What are the most effective lead generation strategies in India?",
    a: "Effective strategies include content marketing, social media outreach, email marketing, search engine optimization (SEO), and attending industry events or trade shows.",
  },
  {
    q: "How long does it take to see results from lead generation services in India?",
    a: "Results vary based on the strategy employed; some campaigns see leads within weeks, while others take several months to refine and scale.",
  },
  {
    q: "How do sales lead generation companies in India help boost business growth?",
    a: "They provide a steady stream of qualified leads, improve conversion rates, and allow internal sales teams to focus on closing deals instead of cold prospecting.",
  },
  {
    q: "How do I choose the right B2B lead generation companies in Mumbai for my business?",
    a: "Consider industry experience, client testimonials, case studies, and the range of services offered to ensure alignment with your pipeline goals.",
  },
];

export default function B2BLeadGenerationServicesPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="B2B Lead Generation Company in India"
        breadcrumbLabel="Services › B2B Lead Generation Company in India"
        subtitle="Targeted, data-driven outbound outreach and GTM strategies that deliver qualified decision-makers."
        backgroundImage="/images/b2b-lead-generation-services.jpg"
      />

      {/* Intro Section */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="w-10 h-0.5 bg-[#003366] mb-3" />
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0a4d8c] mb-1.5">
                SERVICES
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
                Expert B2B Lead Generation in India
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              <p>
                At DemandFluence, we are one of the certified B2B lead generation companies who
                understand your business and your clients&apos; profiles to craft a meaningful,
                effective strategy for B2B lead generation services. We get your B2B lead generation
                process running in all gears, from start to finish and everything in between.
              </p>
              <p>
                As leading sales lead generation experts in Pune and Mumbai, we specialize in
                delivering high-quality leads tailored to your business needs—helping B2B companies
                stand out through targeted lead generation strategies that elevate sales.
              </p>
            </div>

            <div className="pt-1">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-[#003366] hover:bg-[#002244] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-md transition-all hover:scale-[1.02]"
              >
                <span>Let&apos;s Connect</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/b2b-lead-generation-services.jpg"
                alt="Expert B2B Lead Generation in India"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>

        {/* 4 Alternating Image + Copy Sections */}
        <div className="space-y-12">
          {ALTERNATING_PILLARS.map((block) => (
            <div
              key={block.title}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white rounded-2xl border border-gray-200/90 p-6 sm:p-10 shadow-sm"
            >
              <div className={`lg:col-span-6 ${block.imageFirst ? "lg:order-1" : "lg:order-2"}`}>
                <div className="relative">
                  <div className="hidden sm:block absolute -top-2 -left-2 w-20 h-20 rounded-xl bg-[#003366] -z-0" />
                  <div className="relative z-10 rounded-2xl overflow-hidden shadow-md border-2 border-white bg-white group">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={block.image}
                      alt={block.title}
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
              <div className={`lg:col-span-6 space-y-4 ${block.imageFirst ? "lg:order-2" : "lg:order-1"}`}>
                <div className="w-10 h-0.5 bg-[#003366]" />
                <h2 className="text-2xl sm:text-3xl font-bold text-[#003366] leading-snug">
                  {block.title}
                </h2>
                <p className="text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
                  {block.description}
                </p>
                <div className="pt-1">
                  <Link
                    href={block.href}
                    className="inline-flex items-center gap-2 rounded-full border border-[#003366] px-5 py-2.5 text-sm font-semibold text-[#002244] hover:bg-[#003366] hover:text-white transition-colors"
                  >
                    <span>{block.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* We Generate Opportunities / YOU CLOSE the Deals */}
        <div className="bg-gradient-to-br from-[#001a35] via-[#002244] to-[#003366] text-white rounded-2xl p-8 sm:p-12 shadow-lg">
          <div className="max-w-3xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-200 mb-2">
              B2B LEAD GENERATION SERVICES
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              We Generate Opportunities. YOU CLOSE the Deals!
            </h2>
            <p className="text-sm sm:text-[15px] text-blue-100/90 leading-relaxed">
              Strengthen your sales pipeline with targeted, data-driven outbound outreach,
              advanced GTM strategies, and intelligent prospecting so your sales team focuses on
              closing more deals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {OPPORTUNITY_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-xl bg-white/10 border border-white/15 p-6 hover:bg-white/15 transition-colors"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <Icon className="w-5 h-5 text-blue-200" />
                    <h3 className="text-lg font-bold text-white">{card.title}</h3>
                  </div>
                  <p className="text-sm text-blue-100/90 leading-relaxed">{card.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Our B2B Lead Generation Services In India (4 alternating blocks) */}
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <div className="w-10 h-0.5 bg-[#003366] mx-auto mb-3" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
              Our B2B Lead Generation Services In India
            </h2>
          </div>

          <div className="space-y-10">
            {SERVICE_BLOCKS.map((block) => (
              <div
                key={block.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white rounded-2xl border border-gray-200/90 p-6 sm:p-10 shadow-sm"
              >
                <div className={`lg:col-span-6 ${block.imageFirst ? "lg:order-1" : "lg:order-2"}`}>
                  <div className="rounded-2xl overflow-hidden shadow-md border-2 border-gray-100 bg-white group">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={block.image}
                      alt={block.title}
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className={`lg:col-span-6 space-y-4 ${block.imageFirst ? "lg:order-2" : "lg:order-1"}`}>
                  <div className="w-10 h-0.5 bg-[#003366]" />
                  <h3 className="text-2xl font-bold text-[#003366]">{block.title}</h3>
                  <p className="text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
                    {block.description}
                  </p>
                  <div className="pt-1">
                    <Link
                      href={block.href}
                      className="inline-flex items-center gap-2 rounded-full border border-[#003366] px-5 py-2.5 text-sm font-semibold text-[#002244] hover:bg-[#003366] hover:text-white transition-colors"
                    >
                      <span>{block.cta}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How We Deliver B2B Lead Generation */}
        <div className="bg-white rounded-2xl border border-gray-200/90 p-7 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden shadow-md border border-gray-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/b2b-how-we-deliver.png"
                alt="How We Deliver B2B Lead Generation"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0a4d8c] mb-1">
                HOW WE DELIVER
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
                B2B Lead Generation
              </h2>
              <p className="text-sm text-[#54595f] mt-2">
                Did you know most B2B buyers complete nearly 60–90% of their research before ever
                speaking!
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {HOW_WE_DELIVER.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.title}
                    className="group relative rounded-xl border border-gray-200 bg-[#f8fafc] hover:bg-gradient-to-br hover:from-[#001f44] hover:to-[#003366] p-5 overflow-hidden transition-all duration-300"
                  >
                    <CardHexOverlay />
                    <div className="relative z-10">
                      <Icon className="w-5 h-5 text-[#003366] group-hover:text-blue-200 mb-2.5 transition-colors" />
                      <h3 className="text-sm font-bold text-[#002244] group-hover:text-white mb-1.5 transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-xs text-[#54595f] group-hover:text-blue-100 leading-relaxed transition-colors">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Want to Enhance Your B2B Lead Generation Efforts? */}
        <div className="bg-white rounded-2xl border border-gray-200/90 p-7 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl font-bold text-[#002244]">
              Want to Enhance Your B2B Lead Generation Efforts?
            </h2>
            <p className="text-sm text-[#54595f] leading-relaxed">
              If you&apos;re looking for expert assistance in creating more prospects for your
              business and improving overall conversion rates, we can be your ideal partner across
              Pune, Mumbai, and India.
            </p>
            <p className="text-sm text-[#54595f] leading-relaxed">
              Let us do the legwork so your inside sales team can concentrate on what they do
              best—closing new accounts rather than wasting time on unproductive outreach.
            </p>
          </div>
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-bold text-[#003366] mb-3">
                How DemandFluence Works:
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#54595f]">
                {[
                  "Create a perfect target database",
                  "Catch prospects through multiple channels",
                  "Design a powerful B2B lead gen campaign",
                  "Generate and nurture your leads",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#003366] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#003366] mb-3">Why Choose Us:</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#54595f]">
                {[
                  "Custom lead generation services",
                  "Meet qualified business leads faster",
                  "Gain new B2B sales opportunities",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#003366] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Inline Service Enquiry Form */}
      <ServiceEnquirySection formName="B2B Lead Generation Services" />

      <ServiceFaqTestimonials faqs={FAQS} />
    </div>
  );
}
