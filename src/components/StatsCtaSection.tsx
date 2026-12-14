import Link from "next/link";
import { CalendarCheck, Handshake, TrendingUp, Users } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";

const STATS = [
  { icon: TrendingUp, target: 18, suffix: "+", label: "Years" },
  { icon: Handshake, target: 300, suffix: "+", label: "Clients" },
  { icon: CalendarCheck, target: 25, suffix: "K+", label: "B2B Appointments" },
  { icon: Users, target: 10, suffix: "K+", label: "Event Leads" },
];

export default function StatsCtaSection() {
  return (
    <section className="relative bg-[#f4f6f9] pb-14">
      {/* Upper Stats Strip */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#001a35] via-[#002244] to-[#003366] text-white pt-14 pb-24 sm:pb-28 px-4">
        {/* Subtle background photo overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-luminosity pointer-events-none"
          style={{ backgroundImage: "url('/images/imgi_106_Rectangle-6463-1-300x200.webp')" }}
        />

        <div className="relative max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/20">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="group flex flex-col items-center text-center px-4 py-3"
              >
                <div className="w-16 h-16 rounded-2xl bg-white text-[#003366] flex items-center justify-center mb-4 shadow-lg ring-4 ring-white/15 group-hover:scale-105 transition-transform duration-300">
                  <Icon className="w-7 h-7 stroke-[1.8]" />
                </div>
                <div className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                </div>
                <p className="mt-1 text-xs sm:text-sm font-medium text-blue-100/90">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Overlapping Floating CTA Banner */}
      <div className="relative max-w-5xl mx-auto px-4 -mt-14 sm:-mt-16 z-10">
        <div className="relative overflow-visible rounded-2xl bg-gradient-to-r from-[#002244] via-[#003366] to-[#0a4d8c] text-white shadow-2xl border border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-6 px-6 py-8 sm:px-10 sm:py-6">
            {/* Person Cutout + Bulb Icon */}
            <div className="md:col-span-3 flex justify-center md:justify-start relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/imgi_15_girl.webp"
                alt="DemandFluence Marketing Specialist"
                className="h-44 sm:h-52 md:-mt-14 w-auto object-contain drop-shadow-xl"
                loading="lazy"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/imgi_16_bulb2.webp"
                alt=""
                aria-hidden="true"
                className="hidden md:block w-10 h-10 object-contain absolute -top-7 right-5 drop-shadow-sm animate-pulse"
              />
            </div>

            {/* Headline */}
            <div className="md:col-span-6 text-center md:text-left">
              <h3 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-white leading-snug">
                Let&apos;s Discuss More About Your Marketing Needs!
              </h3>
            </div>

            {/* Action Button */}
            <div className="md:col-span-3 flex justify-center md:justify-end">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center bg-[#111827] hover:bg-black text-white font-semibold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-lg shadow-md transition-all duration-200 hover:scale-105"
              >
                DISCOVER MORE
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
