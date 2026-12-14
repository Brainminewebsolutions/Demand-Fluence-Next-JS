"use client";

import { useEffect, useRef, useState } from "react";
import { Crosshair, FileText, Network, Settings2 } from "lucide-react";
import CardHexOverlay from "@/components/CardHexOverlay";

const MINI_BARS = [
  { label: "Snipper Approach", level: 95 },
  { label: "Multi-channel Approach", level: 92 },
  { label: "Engaging Content", level: 90 },
  { label: "Process Oriented", level: 94 },
];

const PILLARS = [
  {
    title: "Snipper Approach",
    icon: Crosshair,
    featured: false,
    description:
      "We take a focused and targeted approach to every potential target, employing precision rather than broad tactics. Our methods are more akin to a sniper's accuracy than a shotgun's dispersion. This ensures we effectively reach and engage the right audience.",
  },
  {
    title: "Process Oriented",
    icon: Settings2,
    featured: false,
    description:
      "Every day brings a flurry of activity, and though it may seem chaotic, there's a method to our madness. Each phase, from our calls to our soft skills, is driven by a rigorous process. This structured approach ensures consistency and efficiency, driving our team towards continuous success.",
  },
  {
    title: "Engaging Content",
    icon: FileText,
    featured: false,
    description:
      "Cheesy or formal, witty or dry, factual or emotional, casual or professional—we tailor our messaging to fit the context. By deeply understanding our target audience, we craft content that truly resonates.",
  },
  {
    title: "Multi-channel Approach",
    icon: Network,
    featured: true,
    description:
      "We have realized and time has proven that calling is not the only means to get to some. There are a myriad of other avenues through which you can reach your clients. We are very active and present across channels, including social media and email, ensuring we cover the widest spectrum possible.",
  },
];

export function AnimatedMiniBars() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
      {MINI_BARS.map((bar, i) => (
        <div key={bar.label} className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#002244]">
            <span>{bar.label}</span>
            <span className="text-[#0a4d8c] tabular-nums">{visible ? `${bar.level}%` : "0%"}</span>
          </div>
          <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#002244] via-[#003366] to-[#0a4d8c] transition-[width] duration-1000 ease-out"
              style={{
                width: visible ? `${bar.level}%` : "0%",
                transitionDelay: `${i * 100}ms`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ApproachGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
      {PILLARS.map((pillar) => {
        const Icon = pillar.icon;
        return (
          <article
            key={pillar.title}
            className="group relative bg-white hover:bg-gradient-to-br hover:from-[#001f44] hover:via-[#003366] hover:to-[#0a4d8c] rounded-2xl border border-gray-200/90 hover:border-[#003366] overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer"
          >
            {/* Crisp vector hexagon pattern in bottom-right corner on hover */}
            <CardHexOverlay />
            <div className="relative z-10 p-7 sm:p-9 flex-1">
              <div className="w-12 h-12 rounded-xl bg-[#eaf1f8] text-[#003366] flex items-center justify-center mb-5 group-hover:bg-white/15 group-hover:text-white transition-colors duration-300">
                <Icon className="w-6 h-6 stroke-[1.7]" />
              </div>
              <h3 className="text-xl font-bold text-[#002244] group-hover:text-white mb-3 transition-colors duration-300">
                {pillar.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-[#54595f] group-hover:text-blue-100/95 leading-relaxed transition-colors duration-300">
                {pillar.description}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
