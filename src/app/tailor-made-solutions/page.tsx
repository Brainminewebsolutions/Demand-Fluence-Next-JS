import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sliders } from "lucide-react";
import PageHero from "@/components/PageHero";
import ServiceFaqTestimonials, { type ServiceFaq } from "@/components/ServiceFaqTestimonials";

export const metadata: Metadata = {
  title: "Tailor Made Solutions & Customized Campaigns | DemandFluence",
  description:
    "Bespoke B2B demand generation campaigns tailored to your industry, geography, technology, and revenue goals.",
};

const FAQS: ServiceFaq[] = [
  {
    q: "What are tailor-made solutions?",
    a: "Tailor-made solutions are customized strategies designed to meet the specific needs of your business, focusing on delivering personalized results and optimizing performance.",
  },
  {
    q: "How do I get started with a customized campaign?",
    a: "You can start by reaching out to us for a consultation, where we will assess your goals and create a bespoke plan to address your requirements.",
  },
  {
    q: "What types of businesses can benefit from your tailor-made solutions?",
    a: "Our solutions cater to a wide range of industries, from startups to established enterprises, all seeking targeted strategies for growth.",
  },
  {
    q: "How long does it take to see results from a customized campaign?",
    a: "Results vary depending on the scope and complexity of the campaign, but we work closely with clients to ensure measurable outcomes within an agreed timeframe.",
  },
  {
    q: "Can I adjust the campaign once it starts?",
    a: "Yes, our campaigns are flexible, and we can make adjustments based on real-time feedback to optimize performance and outcomes.",
  },
];

export default function TailorMadeSolutionsPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="Customized Campaign"
        breadcrumbLabel="Services › Customized Campaign"
        subtitle="Bespoke demand generation campaigns tailored to your industry, geography, and technology."
        backgroundImage="/images/customized-campaign.jpg"
      />

      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="w-10 h-0.5 bg-[#003366] mb-3" />
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0a4d8c] mb-1.5">
                SERVICES
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
                Tailor Made Solutions
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              <p className="font-semibold text-[#002244]">
                &lsquo;One campaign suits all&rsquo; formula does not work.
              </p>
              <p>
                While organizing a demand generation program for you, we factor your parameters and
                test permutations to design the best campaign—tailored specifically for your
                industry, geography, and technology.
              </p>
              <p>
                If you&apos;ve been dealing with lead generation companies that fail to deliver
                real, valuable connections and leads, get in touch with us and see how a bespoke
                campaign performs.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {[
                "Industry-specific targeting",
                "Geography & timezone alignment",
                "Tech-stack & persona customization",
                "Real-time feedback adjustments",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-xl bg-white border border-gray-200 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#002244]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#003366] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-[#003366] hover:bg-[#002244] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-md transition-all hover:scale-[1.02]"
              >
                <Sliders className="w-4 h-4" />
                <span>Start Your Tailored Campaign</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/customized-campaign.jpg"
                alt="Tailor Made Solutions and Customized Campaign"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      <ServiceFaqTestimonials faqs={FAQS} />
    </div>
  );
}
