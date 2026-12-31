import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarCheck, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import ServiceFaqTestimonials from "@/components/ServiceFaqTestimonials";

export const metadata: Metadata = {
  title: "Event Promotion | DemandFluence",
  description:
    "B2B event promotion services for conferences, seminars, road shows, and trade shows—from pre-event invites and meeting booking to post-event follow-up.",
};

const HIGHLIGHTS = [
  "End-to-end invite and outreach management",
  "Pre-event B2B appointment & meeting booking",
  "Targeted delegate & qualified attendee acquisition",
  "Regular campaign reporting & contact insights",
  "Direct prospect introductions & post-event follow-ups",
];

export default function EventPromotionPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="Event Promotion"
        breadcrumbLabel="Services › Event Promotion"
        subtitle="Maximize qualified attendees, booked booth meetings, and ROI across conferences, seminars, and trade shows."
        backgroundImage="/images/event-promotion.jpg"
      />

      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="w-10 h-0.5 bg-[#003366] mb-3" />
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0a4d8c] mb-1.5">
                SERVICES
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">Event Promotion</h2>
            </div>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              <p className="font-semibold text-[#002244]">
                Looking forward to participating in an event or road show? Or want to organize a
                seminar?
              </p>
              <p>
                Events such as conferences, seminars, road shows, and trade shows serve as a
                high-octane engine for lead generation—when you attract the right audience.
              </p>
              <p>
                DemandFluence handles the entire invite and outreach process. We fix meetings,
                provide regular reports and valuable contact insights, and manage post-event
                follow-ups—from pre to post, we cover it all.
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#002244]"
                >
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
                <CalendarCheck className="w-4 h-4" />
                <span>Promote Your Next Event</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/event-promotion.jpg"
                alt="B2B Event Promotion Services"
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
