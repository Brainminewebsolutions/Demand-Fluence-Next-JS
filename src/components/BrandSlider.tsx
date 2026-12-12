"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CLIENT_LOGOS } from "@/data/homeData";

export default function BrandSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const scrollByAmount = (direction: "left" | "right") => {
    if (!trackRef.current) return;
    const offset = direction === "left" ? -320 : 320;
    trackRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section className="py-10 border-y border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#54595f] mb-7">
          Trusted by Leading B2B &amp; Enterprise Brands
        </p>

        <div
          className="relative group"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Left Arrow */}
          <button
            type="button"
            onClick={() => scrollByAmount("left")}
            aria-label="Previous brands"
            className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/95 border border-gray-200 shadow-md items-center justify-center text-[#003366] hover:bg-[#003366] hover:text-white transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Slider Track */}
          <div
            ref={trackRef}
            className="overflow-x-auto no-scrollbar scroll-smooth"
          >
            <div
              className={`flex items-center gap-10 sm:gap-14 w-max px-4 ${
                paused ? "animate-marquee-paused" : "animate-marquee"
              }`}
            >
              {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
                <div
                  key={`${logo.name}-${idx}`}
                  className="shrink-0 flex items-center justify-center h-14 px-4 rounded-xl transition-all duration-300 hover:scale-110 hover:bg-gray-50"
                >
                  <img
                    src={logo.src}
                    alt={logo.name}
                    className="max-h-11 w-auto object-contain grayscale-[25%] hover:grayscale-0 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={() => scrollByAmount("right")}
            aria-label="Next brands"
            className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/95 border border-gray-200 shadow-md items-center justify-center text-[#003366] hover:bg-[#003366] hover:text-white transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
