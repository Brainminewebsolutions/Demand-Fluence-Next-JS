"use client";

import { useEffect, useRef, useState } from "react";
import { Award, Briefcase } from "lucide-react";

export type LeaderSkill = {
  label: string;
  level: number;
};

export type LeaderProfile = {
  name: string;
  initials: string;
  role: string;
  highlight: string;
  skills: LeaderSkill[];
  bio: string;
};

function AnimatedPercentage({ target, active }: { target: number; active: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    let rafId = 0;
    const duration = 950;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  return <span className="text-[11px] text-blue-100/95 ml-2 shrink-0 tabular-nums">{value}%</span>;
}

function LeaderCard({ leader, index }: { leader: LeaderProfile; index: number }) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={cardRef}
      style={{ transitionDelay: `${index * 80}ms` }}
      className={`group bg-white rounded-2xl border border-gray-200/90 shadow-sm hover:shadow-xl hover:border-[#003366]/25 hover:-translate-y-1 transition-all duration-700 ease-out overflow-hidden ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      <div className="p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Identity Column */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#002244] to-[#0a4d8c] text-white flex items-center justify-center text-3xl font-bold shadow-md mb-4 ring-4 ring-[#eaf1f8] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
              {leader.initials}
            </div>
            <h2 className="text-3xl font-bold text-[#002244] tracking-tight group-hover:text-[#0a4d8c] transition-colors">
              {leader.name}
            </h2>
            <span className="mt-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eaf1f8] text-[#003366] text-xs font-semibold">
              <Briefcase className="w-3.5 h-3.5" />
              {leader.role}
            </span>
            <p className="mt-3 text-xs font-medium text-[#54595f] inline-flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[#0a4d8c] shrink-0" />
              {leader.highlight}
            </p>
          </div>

          {/* Right Skill Meters Column */}
          <div className="lg:col-span-8 space-y-3">
            {leader.skills.map((skill, sIdx) => (
              <div
                key={skill.label}
                className="w-full h-8 rounded-full bg-gray-200/90 overflow-hidden p-0.5 transition-transform duration-200 hover:scale-[1.01]"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#002244] via-[#003366] to-[#0a4d8c] flex items-center justify-between px-4 text-xs font-semibold text-white shadow-xs transition-[width,filter] duration-1000 ease-out hover:brightness-110"
                  style={{
                    width: visible ? `${skill.level}%` : "0%",
                    transitionDelay: `${sIdx * 90}ms`,
                  }}
                >
                  <span className="truncate">{skill.label}</span>
                  <AnimatedPercentage target={skill.level} active={visible} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bio */}
        <div className="mt-8 pt-6 border-t border-gray-100">
          <p className="text-[#54595f] text-sm sm:text-[15px] leading-relaxed">
            {leader.bio}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function LeadersShowcase({ leaders }: { leaders: LeaderProfile[] }) {
  return (
    <div className="space-y-8">
      {leaders.map((leader, idx) => (
        <LeaderCard key={leader.name} leader={leader} index={idx} />
      ))}
    </div>
  );
}
