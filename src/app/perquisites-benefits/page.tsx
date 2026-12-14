import type { Metadata } from "next";
import Link from "next/link";
import {
  BadgePercent,
  CalendarHeart,
  Clock,
  Gift,
  Laptop,
  PartyPopper,
  Plane,
  Quote,
  Wallet,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import StatsCtaSection from "@/components/StatsCtaSection";
import CardHexOverlay from "@/components/CardHexOverlay";

export const metadata: Metadata = {
  title: "Perquisites & Benefits | DemandFluence",
  description:
    "Explore employee perks and benefits at DemandFluence: competitive compensation, festive & paid leaves, paid sabbaticals, bonus sharing, and team trips.",
};

const PERKS = [
  {
    title: "Aggressive compensation plan",
    icon: Wallet,
    description:
      "We believe that people aren't part of our business, they ARE our business. We compensate well and recognize that earning for hard work is important at the end of the day. We are absolutely dedicated to ensuring a compensation plan which is unmatched by competition.",
  },
  {
    title: "Festive leaves",
    icon: CalendarHeart,
    description:
      "We value culture and respect festivals, we want everyone on board to enjoy them. Strictly put, if there is an event you need to be at, your seat will be waiting for you when you get back.",
  },
  {
    title: "Utilities",
    icon: Laptop,
    description:
      "You can't do the job if you don't have the tools. Today that means, all the modern technology from phones to laptops to Internet and power. We'll provide it for you.",
  },
  {
    title: "Paid leaves",
    icon: Clock,
    description: "Everyone deserves some time off for that vacation. Period!",
  },
  {
    title: "Paid Sabbatical",
    icon: Gift,
    description:
      "Sometimes you just need to take a break. We understand, and we support our employees in their efforts to recharge their batteries. Our paid sabbatical program will let you put aside your work everything that issues for a year and rest, your job will be waiting when you return.",
  },
  {
    title: "Bonus Sharing",
    icon: BadgePercent,
    description:
      "Everything we accomplish as a company is the direct result of the hard work of everyone in the organization. We think that should be rewarded so we routinely give bonuses for successes and have a profit sharing program.",
  },
  {
    title: "Fun events",
    icon: PartyPopper,
    description:
      "Sometimes the work week can feel like a marathon. We try to ensure that even at the most demanding times, we take a little time to do something fun and exciting.",
  },
  {
    title: "Company sponsored trips",
    icon: Plane,
    description:
      "Each year we like to take a short break from work and start to bond in ways which would be awkward to come together as a team outside the office.",
  },
];

const TESTIMONIALS = [
  {
    role: "– Senior Vice President",
    company:
      "At one of the largest independent providers of software testing and Quality Management services",
    quote:
      "I found this team to be extremely focused on work. They were able to open gates in some of the most critical accounts for us. What I liked best was the collaborative approach of work with the client which helped us in understanding their process, allowing us to give feedback and thereby achieving the goal.",
  },
  {
    role: "– Senior Marketing Manager",
    company:
      "An Indian MNC that provides business consulting, information technology, and software engineering services outsourcing services",
    quote:
      "We were one of the exhibitors at SISO event where Gunjan's team helped us book appointments with the right audience which resulted in a couple of big business opportunities. Splendid job right from pre to post-event support.",
  },
];

export default function PerquisitesBenefitsPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="Perquisites & Benefits"
        breadcrumbLabel="Perquisites & Benefits"
        subtitle="Rewarding hard work, supporting personal milestones, and building a workplace people love."
        backgroundImage="/images/hero-perquisites.webp"
      />

      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {PERKS.map((perk) => {
            const Icon = perk.icon;
            return (
              <article
                key={perk.title}
                className="group relative bg-white hover:bg-gradient-to-br hover:from-[#001f44] hover:via-[#003366] hover:to-[#0a4d8c] rounded-2xl border border-gray-200/90 hover:border-[#003366] overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <CardHexOverlay />
                <div className="relative z-10 p-7 sm:p-9">
                  <div className="w-12 h-12 rounded-xl bg-[#eaf1f8] text-[#003366] flex items-center justify-center mb-5 group-hover:bg-white/15 group-hover:text-white transition-colors duration-300">
                    <Icon className="w-6 h-6 stroke-[1.7]" />
                  </div>
                  <h2 className="text-xl font-bold text-[#002244] group-hover:text-white mb-3 transition-colors duration-300">
                    {perk.title}
                  </h2>
                  <p className="text-sm sm:text-[15px] text-[#54595f] group-hover:text-blue-100/95 leading-relaxed transition-colors duration-300">
                    {perk.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <StatsCtaSection />

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 py-14 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="w-10 h-0.5 bg-[#003366] mb-3" />
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0a4d8c] mb-1.5">
              OUR TESTIMONIALS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
              What They&apos;re Talking About Us.
            </h2>
          </div>
          <Link
            href="/#testimonials"
            className="self-start sm:self-auto bg-[#111827] hover:bg-black text-white text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-lg transition-colors"
          >
            VIEW MORE
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.role}
              className="bg-white rounded-2xl border border-gray-200/90 overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              <div className="bg-[#eef3f8] px-6 py-5 border-b border-gray-200/80 text-center">
                <h3 className="text-base font-bold text-[#002244]">{item.role}</h3>
                <p className="text-xs text-[#54595f] mt-1 leading-relaxed">{item.company}</p>
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-center text-center">
                <Quote className="w-6 h-6 text-[#0a4d8c]/40 mx-auto mb-3" />
                <p className="text-sm text-[#54595f] leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
