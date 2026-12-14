import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import LeadersShowcase, { type LeaderProfile } from "./LeadersShowcase";
import StatsCtaSection from "@/components/StatsCtaSection";

export const metadata: Metadata = {
  title: "Leaders | DemandFluence",
  description:
    "Meet the leadership team driving B2B lead generation, operations, and financial excellence at DemandFluence.",
};

const LEADERS: LeaderProfile[] = [
  {
    name: "Gunjan",
    initials: "G",
    role: "Founder & CEO",
    highlight: "20+ Years Experience • 500+ Global Clients",
    skills: [
      { label: "Domain Experience", level: 98 },
      { label: "Creativity", level: 78 },
      { label: "Campaign Management", level: 95 },
      { label: "Writing", level: 96 },
      { label: "Coffee Making", level: 45 },
      { label: "Integrity", level: 100 },
    ],
    bio: "Marketing enthusiast & a passionate perfectionist is how people define Gunjan. He truly believes that good enough is not really enough. His experience spans over 20 meticulous years in the lead generation world thereby gaining deep understanding of the job. Has campaigned for 500+ clients globally and hence is well rooted to the job. A true professional whose passion for M&T – Management of Things (Aka E-Comms) motivated him to the very top of the game. Holds an MBA from Symbiosis University where he also bagged Annual Business Competition award for 2 years in a row. Calls himself a workaholic rather workaholic ;) If not in office, you will find him either pumping iron at the gym or riding a horse when not strategizing for clients.",
  },
  {
    name: "Aashika",
    initials: "A",
    role: "Chartered Accountant",
    highlight: "Financial Operations & Compliance",
    skills: [
      { label: "Domain Knowledge", level: 92 },
      { label: "Analytics", level: 78 },
      { label: "Punctuality", level: 98 },
      { label: "Financial Management", level: 82 },
      { label: "Compliance", level: 97 },
      { label: "Reading", level: 70 },
    ],
    bio: "Aashika is our Money Manager 😉. She has been accountable literally for our smooth steering of financial operations at DemandFluence given the challenges of a dynamically growing company. Prior to joining DemandFluence Aashika worked at KC Mehta & Co where she seamlessly handled financial audits and made a mark with her phenomenal dedication. Graduated from MS University, she's a Chartered Accountant. Besides finance, talk to her about stocks or fashion trends and you have her full attention!",
  },
  {
    name: "Rajat",
    initials: "R",
    role: "Operations & Delivery",
    highlight: "Tech-Enabled Delivery & Execution",
    skills: [
      { label: "Thought clarity", level: 91 },
      { label: "Communication", level: 85 },
      { label: "Ownership", level: 98 },
      { label: "Eye For Detail", level: 88 },
      { label: "Singing", level: 43 },
      { label: "Problem Solving", level: 90 },
    ],
    bio: "Rajat has seamlessly blended the realms of Tech and Marketing to craft a thriving career! He looks after operations and delivery at DemandFluence, a position which he has earned over years of successful track record. He believes his success stems from unwavering commitment to timelines, thereby displaying ownership and dependability to those around him. Beyond his workaholic persona, Rajat harbors a genuine passion for sports, with cricket holding a special place. You know how to break the ice with him now!",
  },
];

export default function LeadersPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#001a35] via-[#003366] to-[#0a4d8c] text-white py-16 sm:py-20 px-4">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 25%, #ffffff 1px, transparent 1px), radial-gradient(circle at 80% 75%, #ffffff 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
        <div className="relative max-w-7xl mx-auto text-center">
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-blue-100/90 mb-3"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-blue-200/70" />
            <span className="text-white font-medium">Leaders</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-3">
            Leaders
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-blue-100/90 leading-relaxed">
            Meet the people driving strategy, operations, and measurable B2B growth at DemandFluence.
          </p>
        </div>
      </section>

      {/* Leaders Cards with scroll & bar animations */}
      <section className="max-w-6xl mx-auto px-4 py-12 sm:py-16">
        <LeadersShowcase leaders={LEADERS} />
      </section>

      {/* Shared Animated Stats + Overlapping CTA */}
      <StatsCtaSection />
    </div>
  );
}
