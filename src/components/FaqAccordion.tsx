"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FAQS } from "@/data/homeData";

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-2.5">
      {FAQS.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className="border border-gray-200 rounded-md overflow-hidden bg-white"
          >
            <button
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className={`w-full flex items-center justify-between px-5 py-3.5 text-left text-sm sm:text-base font-medium transition-colors cursor-pointer ${
                isOpen
                  ? "bg-[#003366] text-white"
                  : "bg-white text-[#1e242b] hover:bg-gray-50"
              }`}
            >
              <span>{faq.question}</span>
              {isOpen ? (
                <Minus className="w-4 h-4 shrink-0" />
              ) : (
                <Plus className="w-4 h-4 shrink-0 text-[#003366]" />
              )}
            </button>
            {isOpen && (
              <div className="px-5 py-4 text-sm text-[#54595f] leading-relaxed bg-white border-t border-gray-100">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
