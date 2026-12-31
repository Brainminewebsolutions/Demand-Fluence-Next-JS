import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeDollarSign,
  CalendarCheck,
  CheckCircle2,
  Globe2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import CardHexOverlay from "@/components/CardHexOverlay";
import ServiceFaqTestimonials, { type ServiceFaq } from "@/components/ServiceFaqTestimonials";

export const metadata: Metadata = {
  title: "B2B Appointment Setting Services | DemandFluence",
  description:
    "Expert B2B appointment setting services designed to streamline your sales process with verified leads, qualified meetings, and measurable ROI.",
};

const REASONS = [
  { title: "Qualified Meetings", icon: CalendarCheck },
  { title: "Expertise", icon: Award },
  { title: "High-quality verified data", icon: CheckCircle2 },
  { title: "Multinational coverage", icon: Globe2 },
  { title: "Source authenticity assured", icon: ShieldCheck },
  { title: "Cost-effective pricing", icon: BadgeDollarSign },
];

const FAQS: ServiceFaq[] = [
  {
    q: "1. What is B2B Appointment Setting Services?",
    a: "B2B appointment setting services identify qualified leads, verify contact information, and schedule meetings with decision-makers on your behalf. Our team handles the outreach to ensure you receive a steady pipeline of sales-ready appointments.",
  },
  {
    q: "2. How do you ensure appointments are with the right people?",
    a: "We use advanced filtering techniques to identify decision-makers, verify their roles and authority, and ensure contact data is current. Our outreach specialists engage prospects who match your target criteria before scheduling meetings.",
  },
  {
    q: "3. What makes your appointment setting different from lead generation?",
    a: "Appointment setting focuses specifically on securing meetings and demos. We handle the qualification, contact verification, and initial outreach to move prospects directly into your sales funnel as meeting-ready leads.",
  },
  {
    q: "4. How many appointments can I expect?",
    a: "Our appointment setting services are scalable and tailored to your goals. We work with you to establish KPIs and deliver a consistent flow of qualified meetings based on your industry, product complexity, and target personas.",
  },
  {
    q: "5. What information do you need to get started?",
    a: "We require your Ideal Customer Profile (ICP), target industries, persona details, product/service offerings, and call-to-value messaging. The more specific you are, the better results we can deliver.",
  },
];

export default function B2BAppointmentSettingServicesPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="B2B Appointment Setting Services"
        breadcrumbLabel="Services › B2B Appointment Setting Services"
        subtitle="Streamline your sales process with verified leads, qualified meetings, and measurable ROI from our expert appointment setting services."
        backgroundImage="/images/imgi_86_B2B-Appointment-Setting-Services-1.webp"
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
                B2B Appointment Setting Services
              </h2>
            </div>
            <div className="space-y-4 text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              <p>
                Need more qualified meetings on your calendar? Our B2B appointment setting services
                are designed to help sales teams book high-quality meetings with decision-makers faster.
                We eliminate the guesswork from lead outreach and ensure your reps connect with the
                right people at the right time.
              </p>
              <p>
                Imagine having a dedicated team that handles prospect qualification, contact verification,
                and initial outreach so your sales team can focus on closing deals. Our appointment
                setting process includes multi-touch engagement strategies that move prospects through
                the funnel and secure meetings that convert.
              </p>
              <p>
                With verified contact data, structured outreach campaigns, and a focus on sales-ready
                leads, our services enhance productivity and shorten your sales cycle. You&apos;ll receive
                meetings with prospects who are genuinely interested in your solutions.
              </p>
              <p>
                While cold calling and manual outreach remain challenging, our systematic approach
                delivers a steady flow of qualified appointments, allowing businesses to focus on
                closing deals and building relationships with potential clients, ultimately boosting
                revenue and growth.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-[#003366] hover:bg-[#002244] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-md transition-all hover:scale-[1.02]"
              >
                <Sparkles className="w-4 h-4" />
                <span>Request Appointment Setting</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/imgi_86_B2B-Appointment-Setting-Services-1.webp"
                alt="B2B Appointment Setting Services"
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
              Why choose us for appointment setting?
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