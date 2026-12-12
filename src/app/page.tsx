import React from "react";
import {
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  Phone,
  Mail,
  Handshake,
  BarChart3,
  Sparkles,
  CalendarCheck,
  Target,
  TrendingUp,
  Building2,
  SlidersHorizontal,
  Megaphone,
  Star,
  Quote,
} from "lucide-react";
import {
  APPROACH_CARDS,
  STRATEGY_GRID_ITEMS,
  DEEP_DIVE_SERVICES,
  GOOGLE_REVIEWS,
  TESTIMONIALS,
  BLOG_POSTS,
} from "@/data/homeData";
import FaqAccordion from "@/components/FaqAccordion";
import ContactButton from "@/components/ContactButton";
import BrandSlider from "@/components/BrandSlider";

const APPROACH_ICONS: Record<string, React.ReactNode> = {
  Handshake: <Handshake className="w-6 h-6 text-white" />,
  BarChart3: <BarChart3 className="w-6 h-6 text-white" />,
  Sparkles: <Sparkles className="w-6 h-6 text-white" />,
};

const STRATEGY_ICONS: Record<string, React.ReactNode> = {
  CalendarCheck: <CalendarCheck className="w-5 h-5 text-white" />,
  Target: <Target className="w-5 h-5 text-white" />,
  TrendingUp: <TrendingUp className="w-5 h-5 text-white" />,
  Building2: <Building2 className="w-5 h-5 text-white" />,
  SlidersHorizontal: <SlidersHorizontal className="w-5 h-5 text-white" />,
  Megaphone: <Megaphone className="w-5 h-5 text-white" />,
};

export default function HomePage() {
  return (
    <div className="bg-white text-[#1e242b] overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="pt-10 pb-14 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-center text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-[#1e242b] leading-tight">
            Smart <span className="text-[#003366]">B2B Lead Generation</span> To
            Drive Your Growth
          </h1>

          {/* Hero Pills Row */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4 sm:gap-8">
            <a
              href="#services-deep-dive"
              className="group flex items-center gap-3 text-sm font-medium text-[#003366] hover:text-[#0a4d8c] transition-colors"
            >
              <img
                src="https://www.demandfluence.com/wp-content/uploads/2025/12/B2B-Appointment-Setting-Services-1-300x273.jpg"
                alt="B2B Appointment Setting Services"
                className="w-10 h-10 rounded-full object-cover border border-gray-200 transition-transform duration-300 group-hover:scale-110"
              />
              <span className="group-hover:underline">
                B2B Appointment Setting Services
              </span>
            </a>

            <div className="inline-flex items-center gap-3 bg-[#003366] text-white px-5 py-2.5 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 text-sm font-medium italic">
              <img
                src="https://www.demandfluence.com/wp-content/uploads/2026/10/7-days.svg"
                alt="7 days"
                className="w-7 h-7 bg-white rounded-full p-0.5"
              />
              <span>First Qualified Appointment in 7 days</span>
            </div>

            <a
              href="#services-deep-dive"
              className="group flex items-center gap-3 text-sm font-medium text-[#003366] hover:text-[#0a4d8c] transition-colors"
            >
              <img
                src="https://www.demandfluence.com/wp-content/uploads/2025/12/B2B-Demand-Generation-1-300x273.jpg"
                alt="B2B Demand Generation Company"
                className="w-10 h-10 rounded-full object-cover border border-gray-200 transition-transform duration-300 group-hover:scale-110"
              />
              <span className="group-hover:underline">
                B2B Demand Generation Company
              </span>
            </a>
          </div>

          {/* Hero Two-Column Visual Cards */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Soft Blue Card */}
            <div className="group lg:col-span-5 bg-[#e8f1fb] rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="text-center mb-5">
                <p className="text-xs uppercase tracking-wider text-[#54595f] font-medium">
                  Connecting you
                </p>
                <h2 className="text-xl sm:text-2xl font-semibold text-[#1e242b] mt-1">
                  With Decision Makers
                </h2>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-sm">
                <img
                  src="/images/hero_image_1.webp"
                  alt="Connecting you with Decision Makers"
                  className="w-full h-64 sm:h-72 object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Right Soft Blush Card */}
            <div className="group lg:col-span-7 bg-[#fdf2f2] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="sm:w-1/2 space-y-5">
                <div className="flex items-center">
                  <span className="w-14 h-14 rounded-full border border-gray-400 inline-block transition-transform duration-300 group-hover:scale-95" />
                  <span className="-ml-5 w-14 h-14 rounded-full bg-[#1e242b] group-hover:bg-[#003366] text-white flex items-center justify-center shadow-md transition-all duration-300 group-hover:translate-x-1">
                    <ArrowUpRight className="w-6 h-6 transition-transform duration-300 group-hover:rotate-12" />
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-normal text-[#1e242b] leading-snug">
                  Commitment To Excellence, Transparency, And Client Satisfaction
                </h2>
              </div>
              <div className="sm:w-1/2 w-full rounded-2xl overflow-hidden shadow-sm">
                <img
                  src="/images/hero_image_2.webp"
                  alt="Commitment to Excellence"
                  className="w-full h-64 sm:h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRANDING IMAGE SLIDER */}
      <BrandSlider />

      {/* 3. DARK APPROACH / OUR SERVICES HIGHLIGHT */}
      <section id="approach" className="bg-[#181c22] text-white pt-16 pb-28">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs uppercase tracking-widest text-blue-300 font-semibold">
                Our Services
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold mt-2 leading-snug">
                Driving Value Through Personalized Lead-Gen Strategies!
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-sm text-gray-300 leading-relaxed border-l-2 border-[#003366] pl-4">
                &ldquo;Understanding the market and consumer expectations to help our
                clients formulate more effective lead-gen strategies and steer
                opportunities their way!&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping 3 Cards */}
      <section className="-mt-20 pb-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {APPROACH_CARDS.map((card) => (
              <div
                key={card.title}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl border border-gray-100 overflow-hidden flex flex-col items-center text-center pb-8 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-full h-44 overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="px-6 pt-5 flex-1">
                  <h3 className="text-lg font-bold text-[#003366]">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#54595f] mt-2 leading-relaxed">
                    {card.description}
                  </p>
                </div>
                <div className="mt-5 w-12 h-12 rounded-full bg-[#003366] group-hover:bg-[#0a4d8c] flex items-center justify-center shadow-md transition-all duration-300 group-hover:scale-110">
                  {APPROACH_ICONS[card.iconName]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT / TRUSTED PARTNER SECTION */}
      <section id="about" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Image with Accent Frame */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="group relative w-full max-w-sm">
                <div className="absolute -inset-3 rounded-3xl border-4 border-[#003366] rotate-2 group-hover:rotate-0 transition-transform duration-500 pointer-events-none" />
                <img
                  src="https://www.demandfluence.com/wp-content/uploads/2026/10/imgi_12_About-image-scaled-1-1379x1536-1.webp"
                  alt="DemandFluence Team"
                  className="relative rounded-3xl w-full h-[380px] object-cover shadow-xl transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </div>

            {/* Right Copy */}
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#003366]">
                Mastering Lead Generation Since 2007
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1e242b] leading-tight">
                The Trusted Partner in{" "}
                <span className="text-[#003366]">Lead Generation Agency</span>
              </h2>
              <p className="text-sm sm:text-base text-[#54595f] leading-relaxed">
                With deep domain expertise across IT, SaaS, Cybersecurity, Cloud,
                and Enterprise Technology, DemandFluence empowers B2B sales teams
                with verified decision-maker intelligence, personalized outreach,
                and qualified sales appointments.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  "First Qualified Appointment in 7 Days",
                  "Verified Decision-Maker Contacts",
                  "Dedicated SDR & Research Teams",
                  "Transparent Pipeline Reporting",
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#1e242b]"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#003366] shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-gray-200 flex flex-wrap items-center gap-6">
                <ContactButton
                  label="GET IN TOUCH"
                  className="bg-[#003366] hover:bg-[#002244] text-white text-xs font-semibold tracking-wider px-6 py-3 rounded-full transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
                />
                <div className="flex flex-wrap items-center gap-5 text-sm text-[#54595f]">
                  <a
                    href="tel:+917049000888"
                    className="inline-flex items-center gap-2 hover:text-[#003366] font-medium transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#003366]" />
                    +91 7049 000 888
                  </a>
                  <a
                    href="mailto:hi@demandfluence.com"
                    className="inline-flex items-center gap-2 hover:text-[#003366] font-medium transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#003366]" />
                    hi@demandfluence.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. AWARD BANNER */}
      <section className="bg-[#0b192c] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-xs uppercase tracking-widest text-amber-300 font-semibold">
              Recognized Excellence
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-wide text-amber-400 mt-1">
              &ldquo;BHARAT LEADERSHIP FEDERATION&rdquo;
            </h2>
          </div>
          <img
            src="https://www.demandfluence.com/wp-content/uploads/2026/05/Demand-fluence-Award-1.webp"
            alt="DemandFluence Award"
            className="h-28 sm:h-32 w-auto object-contain transition-transform duration-300 hover:scale-105"
          />
        </div>
      </section>

      {/* 6. PERSONALIZED LEAD-GEN GRID + DARK CTA CARD */}
      <section id="personalized-grid" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#003366]">
                What We Deliver
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1e242b] mt-1">
                Driving Value Through Personalized Lead-Gen Strategies!
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm text-[#54595f]">
                &ldquo;Understanding the market and consumer expectations to help our
                clients formulate more effective lead-gen strategies and steer
                opportunities their way!&rdquo;
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* 6 Service Cards (2x3) */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {STRATEGY_GRID_ITEMS.map((item) => (
                <a
                  key={item.title}
                  href="#services-deep-dive"
                  className="group bg-white rounded-xl border border-gray-200 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
                >
                  <div className="h-2 bg-[#003366] group-hover:bg-[#0a4d8c] transition-colors" />
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#003366] group-hover:scale-110 transition-transform duration-300 flex items-center justify-center">
                      {STRATEGY_ICONS[item.iconName]}
                    </div>
                    <h3 className="text-base font-semibold text-[#1e242b] group-hover:text-[#003366] transition-colors leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </a>
              ))}
            </div>

            {/* Right Dark CTA Card */}
            <div className="lg:col-span-4 bg-[#141a24] text-white rounded-2xl p-8 flex flex-col justify-between relative overflow-hidden shadow-lg">
              <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-[#003366]/45 blur-2xl" />
              <div className="relative z-10 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-blue-300">
                  GET STARTED
                </p>
                <h3 className="text-2xl font-bold leading-snug">
                  Ready to Explore a Personalized B2B Strategy for your Business?
                </h3>
              </div>
              <div className="relative z-10 mt-8">
                <ContactButton
                  label="Contact Us"
                  className="bg-[#003366] hover:bg-[#0a4d8c] text-white text-sm font-semibold px-6 py-3 rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. ALTERNATING 5 SERVICE DEEP-DIVE BLOCKS */}
      <section id="services-deep-dive" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 space-y-16">
          {DEEP_DIVE_SERVICES.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={service.title}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`lg:col-span-5 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="relative rounded-2xl overflow-hidden shadow-md border-4 border-[#003366]/10 group-hover:border-[#003366]/25 transition-colors">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 space-y-4 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#003366]">
                    {service.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#54595f] leading-relaxed">
                    {service.description}
                  </p>
                  <ContactButton
                    label="Learn More"
                    className="inline-flex items-center gap-2 border border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-white text-sm font-medium px-5 py-2 rounded-full transition-all duration-200 cursor-pointer"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. GOOGLE REVIEWS SECTION */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-[#003366] text-white text-center py-4 px-6 rounded-t-xl">
            <h2 className="text-xl sm:text-2xl font-bold">
              See Why Clients Choose Demand Fluence
            </h2>
          </div>

          <div className="bg-white border border-t-0 border-gray-200 rounded-b-xl p-6 sm:p-8 shadow-xs">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
              {/* Summary Box */}
              <div className="text-center md:border-r md:border-gray-200 md:pr-6 space-y-1.5">
                <p className="text-lg font-bold text-[#1e242b]">EXCELLENT</p>
                <div className="flex items-center justify-center gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-[#54595f]">Based on 44 reviews</p>
                <img
                  src="https://cdn.trustindex.io/assets/platform/Google/logo.svg"
                  alt="Google"
                  className="h-6 mx-auto mt-2"
                />
              </div>

              {/* 3 Review Cards */}
              {GOOGLE_REVIEWS.map((rev) => (
                <div
                  key={rev.author}
                  className="bg-gray-50 rounded-xl p-4 border border-gray-100 space-y-2 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-[#1e242b]">
                        {rev.author}
                      </p>
                      <p className="text-[11px] text-[#54595f]">{rev.date}</p>
                    </div>
                    <img
                      src="https://cdn.trustindex.io/assets/platform/Google/icon.svg"
                      alt="Google"
                      className="w-5 h-5"
                    />
                  </div>
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-[#54595f] leading-relaxed">
                    {rev.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#003366]">
                Our Testimonials
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1e242b] mt-1">
                What They&apos;re Talking About Us ?
              </h2>
            </div>
            <ContactButton
              label="View More"
              className="bg-[#1e242b] hover:bg-[#003366] text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-colors cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.role}
                className="bg-gray-50 rounded-2xl p-6 sm:p-8 border border-gray-200 flex flex-col justify-between space-y-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="space-y-2 border-b border-gray-200 pb-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-[#003366]">
                      {item.role}
                    </h3>
                    <Quote className="w-6 h-6 text-[#003366]/30" />
                  </div>
                  <p className="text-xs text-[#54595f]">{item.company}</p>
                </div>
                <p className="text-sm text-[#54595f] leading-relaxed italic">
                  {item.quote}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. LATEST & TRENDING BLOG */}
      <section id="blog" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#003366]">
              From The Blog
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1e242b] mt-1">
              Latest &amp; Trending Blog
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.title}
                className="group bg-[#003366] text-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-xs text-blue-100 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                  <div>
                    <a
                      href="#footer"
                      className="inline-flex items-center gap-1.5 bg-[#0a4d8c] hover:bg-white hover:text-[#003366] text-white text-xs font-semibold px-4 py-2 rounded-md transition-colors"
                    >
                      Learn more <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FREQUENTLY ASKED QUESTIONS */}
      <section id="faq" className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#003366]">
              FAQ
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1e242b] mt-1">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion />
        </div>
      </section>
    </div>
  );
}
