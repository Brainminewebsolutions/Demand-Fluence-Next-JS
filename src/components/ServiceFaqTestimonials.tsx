"use client";

import Link from "next/link";
import { ChevronDown, Quote } from "lucide-react";
import StatsCtaSection from "./StatsCtaSection";
import { useState } from "react";

export type ServiceFaq = {
  q: string;
  a: string;
};

const DEFAULT_TESTIMONIALS = [
  {
    role: "– Senior Vice President",
    company:
      "At one of the largest independent providers of software testing and Quality Managed services",
    quote:
      "I found this team to be extremely focused on work. They were able to open gates in some of the most critical accounts for us. What I liked best was the collaborative approach of work with the client which helped us in understanding their process, allowing us to give feedback and thereby achieving the goal.",
  },
  {
    role: "– Senior Marketing Manager",
    company:
      "At Indian MNC that provides business consulting, information technology, software engineering and outsourcing services.",
    quote:
      "We were one of the exhibitors at SIBOS event where Gunjan's team helped us fixed appointments with the right audience which resulted in a couple of big business opportunities. Splendid job right from pre-to-post event support.",
  },
];

export default function ServiceFaqTestimonials({ faqs }: { faqs: ServiceFaq[] }) {
  const [activeQuestion, setActiveQuestion] = useState<string | null>(null);

  return (
    <>
      {faqs.length > 0 && (
        <section className="bg-white border-y border-gray-200/80 py-14 sm:py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <div className="w-10 h-0.5 bg-[#003366] mx-auto mb-3" />
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0a4d8c] mb-1.5">
                FAQ&apos;S
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map((item) => (
                <div key={item.q} className="group rounded-xl border border-gray-200 overflow-hidden transition-all">
                  <button
                    type="button"
                    onClick={() => setActiveQuestion(item.q)}
                    className={`flex items-center justify-between gap-4 w-full px-5 py-4 cursor-pointer list-none font-semibold text-sm sm:text-base text-left transition-colors ${
                      activeQuestion === item.q
                        ? "bg-[#003366] text-white border-[#003366]"
                        : "bg-[#f8fafc] text-[#002244] border-transparent"
                    }`}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        activeQuestion === item.q
                          ? "rotate-180 text-white"
                          : "text-[#003366]"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {activeQuestion === item.q && (
                    <div className="px-5 pb-4 text-sm text-[#54595f] leading-relaxed border-t border-[#003366]/30 pt-3 bg-white">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <StatsCtaSection />

      <section className="max-w-7xl mx-auto px-4 py-14 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="w-10 h-0.5 bg-[#003366] mb-3" />
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0a4d8c] mb-1.5">
              OUR TESTIMONIALS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
              What they&apos;re talking about us ?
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
          {DEFAULT_TESTIMONIALS.map((item) => (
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
    </>
  );
}
