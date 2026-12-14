import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ChevronRight, Layers } from "lucide-react";
import StatsCtaSection from "@/components/StatsCtaSection";

export const metadata: Metadata = {
  title: "Why We Exist | DemandFluence",
  description:
    "Discover why DemandFluence exists: solving in-house lead generation overwhelm and outsourcing doubts with transparent B2B demand generation.",
};

export default function WhyWeExistPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#001a35] text-white py-20 sm:py-24 px-4">
        <div
          className="absolute inset-0 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: "url('/images/imgi_43_Why-we-exist.webp')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#001a35]/50 via-[#002244]/45 to-[#003366]/45 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto text-center drop-shadow-sm">
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-blue-100/90 mb-3"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-blue-200/70" />
            <span className="text-white font-medium">Why we exist</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-3">
            Why we exist
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-blue-100/90 leading-relaxed">
            Turning unpredictable lead generation into a transparent, repeatable growth engine.
          </p>
        </div>
      </section>

      {/* Problem & Challenge Section */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Heading + Framed Image */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="w-10 h-0.5 bg-[#003366] mb-3" />
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0a4d8c] mb-2">
                WHY WE EXIST
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#002244] leading-tight">
                You want to grow your business, but lead generation is a nightmare.
              </h2>
            </div>

            <div className="relative max-w-lg pt-2 pb-4">
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-[#003366] to-[#0a4d8c] -rotate-1 opacity-90" />
              <div className="relative z-10 aspect-[16/10] rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white group cursor-pointer">
                {/* Default Front Image (full color, no blue overlay) */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/imgi_11_img-front1.webp"
                  alt="B2B marketing team collaborating on lead generation strategy"
                  className="w-full h-full object-cover transition-all duration-500 group-hover:opacity-0 group-hover:scale-105"
                />
                {/* 2nd Image shown smoothly on hover */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/imgi_13_img-back1.webp"
                  alt="DemandFluence strategy and analytics collaboration"
                  className="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100"
                />
              </div>
            </div>
          </div>

          {/* Right Pain-Point Cards */}
          <div className="lg:col-span-6 space-y-6">
            <div className="group bg-white rounded-2xl border border-gray-200/90 p-6 sm:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#003366] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#002244] mb-2">
                    In-House Overwhelm
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
                    When you try to do it in-house, you feel that it&apos;s a mammoth task. Right
                    from making a plan and identifying resources to delivering and developing best
                    practices—it can be overwhelming, especially when that&apos;s not what your
                    business is.
                  </p>
                </div>
              </div>
            </div>

            <div className="group bg-white rounded-2xl border border-gray-200/90 p-6 sm:p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#003366] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#002244] mb-2">
                    Outsourcing Doubts
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
                    Is it the alternative to outsource? Not literally. You put a check and you get
                    handed a list of names, phone numbers, and e-mail addresses. Is it faster?
                    Sure, but is it better? How confident are you that the leads you get are actual
                    genuine leads and not an slammed meeting? You don&apos;t know who&apos;s even
                    working on it. The truth is most arrangements turn sour. Let aside all the
                    manipulation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transition Heading */}
      <section className="bg-white border-t border-gray-200/80 py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="w-10 h-0.5 bg-[#003366] mb-3" />
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0a4d8c] mb-1.5">
            IT&apos;S A MESS.
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
            That&apos;s where DemandFluence comes in.
          </h2>
        </div>
      </section>

      {/* Shared Animated Stats + Overlapping CTA */}
      <StatsCtaSection />
    </div>
  );
}
