"use client";

import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/homeData";
import { useState } from "react";

export default function FaqAccordion() {
  const [activeQuestion, setActiveQuestion] = useState<string | null>(null);

  const toggleItem = (question: string) => {
    setActiveQuestion((prev) => (prev === question ? null : question));
  };

  const isOpen = (question: string) => activeQuestion === question;

  return (
    <div className="space-y-3">
      {FAQS.map((item) => (
        <div
          key={item.question}
          className="group rounded-xl border border-gray-200 overflow-hidden transition-all"
        >
          <button
            type="button"
            onClick={() => toggleItem(item.question)}
            aria-expanded={isOpen(item.question)}
            className={`flex items-center justify-between gap-4 w-full px-5 py-4 cursor-pointer list-none font-semibold text-sm sm:text-base text-left transition-colors ${
              isOpen(item.question)
                ? "bg-[#003366] text-white border-[#003366]"
                : "bg-[#f8fafc] text-[#002244] border-transparent"
            }`}
          >
            <span>{item.question}</span>
            <ChevronDown
              className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                isOpen(item.question) ? "rotate-180 text-white" : "text-[#003366]"
              }`}
              aria-hidden="true"
            />
          </button>
          {isOpen(item.question) && (
            <div className="px-5 pb-4 text-sm text-[#54595f] leading-relaxed border-t border-[#003366]/30 pt-3 bg-white">
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}