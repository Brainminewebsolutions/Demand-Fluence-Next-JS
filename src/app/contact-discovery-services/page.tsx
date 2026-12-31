import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeDollarSign,
  CheckCircle2,
  Globe2,
  SearchCheck,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import CardHexOverlay from "@/components/CardHexOverlay";
import ServiceFaqTestimonials, { type ServiceFaq } from "@/components/ServiceFaqTestimonials";

export const metadata: Metadata = {
  title: "Contact Discovery Services | DemandFluence",
  description:
    "Custom-built, verified B2B contact discovery services to reach decision-makers on the first attempt and maximize campaign ROI.",
};

const REASONS = [
  { title: "Expertise", icon: Award },
  { title: "High quality, verified data", icon: CheckCircle2 },
  { title: "Multinational contacts coverage", icon: Globe2 },
  { title: "Latest information scrutiny", icon: SearchCheck },
  { title: "Assured source authenticity", icon: ShieldCheck },
  { title: "Cost effective pricing", icon: BadgeDollarSign },
];

const FAQS: ServiceFaq[] = [
  {
    q: "1. What is Contact Discovery Services?",
    a: "Contact discovery services help identify key decision-makers and relevant contacts within an organization for targeted outreach and effective sales strategies.",
  },
  {
    q: "2. How accurate is the contact information provided?",
    a: "We ensure high accuracy through a combination of manual and automated processes, regularly updating contact data to maintain reliability.",
  },
  {
    q: "3. Can you provide contact discovery for specific industries?",
    a: "Yes, we specialize in customized contact discovery tailored to various industries, ensuring you get the most relevant leads for your business.",
  },
  {
    q: "4. What formats do you deliver the contact data in?",
    a: "Contact data can be provided in multiple formats, including CSV, Excel, and integrated directly into your CRM.",
  },
  {
    q: "5. How long does it take to get the contact information?",
    a: "The timeline for delivering contact information depends on the scope of your project, but we aim to provide results within 5-7 business days.",
  },
];

export default function ContactDiscoveryServicesPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="Contact Discovery Services"
        breadcrumbLabel="Services › Contact Discovery Services"
        subtitle="Custom-built, verified B2B contact lists engineered to reach the right decision-makers on the first attempt."
        backgroundImage="/images/contact-discovery-services.jpg"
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
                Contact Discovery Services
              </h2>
            </div>
            <div className="space-y-4 text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              <p>
                Want to build a solid, valuable contact list that works out for generating massive
                leads? At DemandFluence we truly specialize in contact generation and provide
                valuable insights into your target market so that you can approach your potential
                customers the best possible way.
              </p>
              <p>
                Do you know what&apos;s the major factor regulating your lead gen campaign&apos;s
                success? It&apos;s none other than the quality of your contacts database. People in
                businesses keep changing, which makes it difficult for you to identify the current
                contacts for your business. Imagine how productive your sales reps will be if they
                get better chances to reach the right contacts in the very first attempt!
              </p>
              <p>
                We assure you that you will never come across and waste your time and resources on
                decayed contacts. We leverage the latest technology tools as well as manual
                expertise in ensuring the data is verified and hence productive.
              </p>
              <p>
                While mailing list brokers and data sellers offer piles of generic contacts, our
                custom contact generation solution delivers extensive, custom-built business
                contacts tailored to your exact criteria.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-[#003366] hover:bg-[#002244] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-md transition-all hover:scale-[1.02]"
              >
                <Sparkles className="w-4 h-4" />
                <span>Request Contact Discovery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/contact-discovery-services.jpg"
                alt="Contact Discovery Services"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>

        {/* Why choose us */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="w-10 h-0.5 bg-[#003366] mx-auto mb-3" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
              Why choose us for building your contact lists?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {REASONS.map((item) => {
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
