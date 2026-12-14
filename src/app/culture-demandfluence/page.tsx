import type { Metadata } from "next";
import {
  Award,
  BookOpen,
  Flame,
  Handshake,
  PartyPopper,
  Target,
  TrendingUp,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import StatsCtaSection from "@/components/StatsCtaSection";
import CardHexOverlay from "@/components/CardHexOverlay";

export const metadata: Metadata = {
  title: "Culture @ DemandFluence | DemandFluence",
  description:
    "Explore the culture at DemandFluence: open communication, continuous learning, goal-oriented execution, organic advancement, and serious fun.",
};

const CULTURE_PILLARS = [
  {
    title: "Walkie Talkie",
    icon: Handshake,
    fullWidth: false,
    description:
      "In order to lead well, CEO believes in being connected to people at every level in the company. That's why his office door is always open to everyone. If you're facing a challenge or want to share some feedback on a recent initiative, or you have an idea that might make things better, he wants to hear it.",
  },
  {
    title: "Learning Should Never Stop",
    icon: BookOpen,
    fullWidth: false,
    description:
      "We believe that every day you're alive is a day you can learn something. That's why we have built continuous learning into our processes. While we work on projects, we are constantly asking ourselves if there is anything that would apply to other projects or our overall work plan. If there is a better way to be found, we'll find it.",
  },
  {
    title: "We're Goal Oriented Vs. Time Oriented",
    icon: Target,
    fullWidth: false,
    description:
      "We're not a standard 9 to 5 shop where what you get done is inherently tied to the hours you put in. We are much more interested in getting the job done than having people clock in and out at the right time every day. Every task we assign an employee is part of a huge task and it succeeds only if every single employee is dedicated to getting their tasks done on time.",
  },
  {
    title: "100% at Work",
    icon: Flame,
    fullWidth: false,
    description:
      "Just because we like to have fun around the office doesn't mean we're not serious when we're working. When we're at work, we believe in being 100% focused on the task at hand. We genuinely believe good is not good enough and it's best when perfected.",
  },
  {
    title: "Serious About Fun",
    icon: PartyPopper,
    fullWidth: false,
    description:
      "We work hard and we play hard. We demand a lot from our employees and the hours they put in. It's only reasonable that we offer everyone a chance to blow off steam as well. We take having fun religiously. We sponsor sporting and other events both inside and outside the office.",
  },
  {
    title: "Organic Advancement",
    icon: TrendingUp,
    fullWidth: false,
    description:
      "Some offices make advancement a matter of office politics. We don't. We're all about putting people down to the test of their abilities. We link promotion and advancement directly to performance milestones. If you meet the milestones, you'll advance. It's as simple as that.",
  },
  {
    title: "Leaders and Champions",
    icon: Award,
    fullWidth: true,
    description:
      "We believe that leaders lead best when they understand the entire organization intimately. That's why we feel it's important to develop leaders within the organization. Leaders and champions are hugely important to drive culture, and culture is hugely important to the work done every single day. We strive hard to reward those who show leadership skills and those who champion their projects and their coworkers.",
  },
];

export default function CulturePage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="Culture @ DemandFluence"
        breadcrumbLabel="Culture @ DemandFluence"
        subtitle="Open doors, continuous learning, merit-based growth, and a team that celebrates every win together."
        backgroundImage="/images/hero-culture.webp"
      />

      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {CULTURE_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className={`group relative bg-white hover:bg-gradient-to-br hover:from-[#001f44] hover:via-[#003366] hover:to-[#0a4d8c] rounded-2xl border border-gray-200/90 hover:border-[#003366] overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 ${
                  item.fullWidth ? "md:col-span-2" : ""
                }`}
              >
                <CardHexOverlay />
                <div className="relative z-10 p-7 sm:p-9">
                  <div className="w-12 h-12 rounded-xl bg-[#eaf1f8] text-[#003366] flex items-center justify-center mb-5 group-hover:bg-white/15 group-hover:text-white transition-colors duration-300">
                    <Icon className="w-6 h-6 stroke-[1.7]" />
                  </div>
                  <h2 className="text-xl font-bold text-[#002244] group-hover:text-white mb-3 transition-colors duration-300">
                    {item.title}
                  </h2>
                  <p className="text-sm sm:text-[15px] text-[#54595f] group-hover:text-blue-100/95 leading-relaxed transition-colors duration-300">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <StatsCtaSection />
    </div>
  );
}
