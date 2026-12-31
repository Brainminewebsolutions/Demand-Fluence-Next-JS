import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import ServiceFaqTestimonials from "@/components/ServiceFaqTestimonials";

export const metadata: Metadata = {
  title: "Consulting | DemandFluence",
  description:
    "Inside sales consulting from senior experts—research, process design, tactics, tools, and execution support.",
};

export default function ConsultingPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="Consulting"
        breadcrumbLabel="Services › Consulting"
        subtitle="Turn your inside sales vision into reality with senior consulting on process, tactics, tools, and metrics."
        backgroundImage="/images/consulting-inner.webp"
      />

      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="w-10 h-0.5 bg-[#003366] mb-3" />
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0a4d8c] mb-1.5">
                SERVICES
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">Consulting</h2>
            </div>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              <p className="font-semibold text-[#002244]">
                Are you still stuck with cold calling or blasting messages against the same contact
                list?
              </p>
              <p>
                Those traditional methods only make your sales cycle lengthier. DemandFluence
                consults with you to understand your current stage, analyze gaps in strategy, and
                implement meaningful, effective inside sales tactics.
              </p>
              <p>
                Our senior consultants advise and support execution across process, implementation,
                tactics, tools, and technology—combining deep research and innovative thinking.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {[
                "Strategy & gap analysis",
                "Process & KPI design",
                "Tools & technology advisory",
                "Hands-on execution support",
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
                <Briefcase className="w-4 h-4" />
                <span>Book a Consulting Call</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/consulting-inner.webp"
                alt="DemandFluence Inside Sales Consulting"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      <ServiceFaqTestimonials faqs={[]} />
    </div>
  );
}
