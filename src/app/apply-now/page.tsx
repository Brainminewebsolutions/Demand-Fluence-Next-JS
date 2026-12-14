import type { Metadata } from "next";
import {
  Briefcase,
  Building2,
  CalendarDays,
  ChevronsRight,
  Clock,
  Laptop,
  MapPin,
  PowerOff,
  UserCheck,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import ApplyNowForm from "./ApplyNowForm";

export const metadata: Metadata = {
  title: "Apply Now | DemandFluence",
  description:
    "Apply for B2B Demand Generation Executive / Officer at DemandFluence in Pune. Full-time role with Monday–Friday schedule.",
};

const WORK_DESCRIPTION = [
  "B2B Appointment Generation.",
  "Believe in limited but focused calls rather than mass calling.",
  "Being well researched about each prospect before reaching out.",
  "Prospecting, educating, qualifying, and developing accounts to create business opportunities.",
  "Writing customized messages to prospects over emails / LinkedIn / etc.",
  "Articulating benefits, market differentiators and value propositions.",
  "Maintaining day to day records on defined systems.",
];

const PREFERRED_ABILITIES = [
  "Quick research over Google, LinkedIn and various other platforms.",
  "Excellent verbal and written communication.",
  "Some experience in Appointment Setting / Calling would be advantage.",
  "Basics of MS Excel or Google Sheets.",
];

const APPLY_ONLY_IF = [
  "You believe you have what it takes to hit a home run!",
  "You're a performer - not a watcher, supervisor, coordinator, or an idea person.",
  "You are a \"go-to\" person because you're reliable, creative, spontaneous and of course, smart.",
  "You're willing to acclimatize with fast-paced high-growth company environment.",
  "You're articulate, persuasive, and tech savvy (this does not mean knowing how to start a computer!)",
  "Your friends / colleagues would gush about you and your awesomeness.",
];

const JOB_INFO = [
  { icon: Briefcase, label: "Job Title", value: "B2B Demand Generation Executive / Officer" },
  { icon: MapPin, label: "Location", value: "Pune Office" },
  { icon: CalendarDays, label: "Working Days", value: "Monday to Friday *" },
  { icon: Clock, label: "Office Time", value: "10 am to 6.30 pm IST *" },
  { icon: PowerOff, label: "Weekly Off", value: "Saturday and Sunday *" },
  { icon: UserCheck, label: "Employee Type", value: "Full Time" },
  { icon: Laptop, label: "Work Experience", value: "Freshers / Experienced" },
  { icon: Building2, label: "Work Place", value: "Work From Office Only" },
];

export default function ApplyNowPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="Apply Now"
        breadcrumbLabel="Apply Now"
        subtitle="Join our high-growth B2B demand generation team in Pune."
        backgroundImage="/images/hero-careers.webp"
      />

      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16 space-y-12">
        {/* Role Details + Job Information Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Role Breakdown */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-gray-200/90 p-6 sm:p-10 shadow-sm space-y-8">
            <div className="flex items-center gap-3.5 pb-5 border-b border-gray-100">
              <div className="w-11 h-11 rounded-xl bg-[#003366] text-white flex items-center justify-center shrink-0">
                <Briefcase className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#002244]">
                B2B Demand Generation Executive / Officer
              </h2>
            </div>

            <div>
              <h3 className="inline-flex items-center gap-1.5 text-sm font-bold text-[#003366] mb-3">
                <ChevronsRight className="w-4 h-4" />
                Description of Work :
              </h3>
              <ul className="space-y-2 text-sm text-[#54595f] pl-4 list-disc">
                {WORK_DESCRIPTION.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="inline-flex items-center gap-1.5 text-sm font-bold text-[#003366] mb-3">
                <ChevronsRight className="w-4 h-4" />
                Preferred Abilities :
              </h3>
              <ul className="space-y-2 text-sm text-[#54595f] pl-4 list-disc">
                {PREFERRED_ABILITIES.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="inline-flex items-center gap-1.5 text-sm font-bold text-[#003366] mb-3">
                <ChevronsRight className="w-4 h-4" />
                Please DO apply only if :
              </h3>
              <ul className="space-y-2 text-sm text-[#54595f] pl-4 list-disc">
                {APPLY_ONLY_IF.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Job Information Card */}
          <aside className="lg:col-span-4 bg-white rounded-2xl border border-gray-200/90 p-6 sm:p-7 shadow-sm lg:sticky lg:top-24">
            <h2 className="text-lg font-bold text-[#002244] pb-4 mb-5 border-b border-gray-100">
              Job Information
            </h2>
            <ul className="space-y-4">
              {JOB_INFO.map((info) => {
                const Icon = info.icon;
                return (
                  <li key={info.label} className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-[#eaf1f8] text-[#003366] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#002244]">{info.label}</p>
                      <p className="text-xs sm:text-sm text-[#54595f] mt-0.5">{info.value}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>

        {/* Application Form */}
        <div>
          <div className="mb-5">
            <div className="w-10 h-0.5 bg-[#003366] mb-3" />
            <h2 className="text-2xl font-bold text-[#002244]">Submit Your Application</h2>
            <p className="text-sm text-[#54595f] mt-1">
              Fields marked with <span className="text-red-500">*</span> are required.
            </p>
          </div>
          <ApplyNowForm />
        </div>
      </section>
    </div>
  );
}
