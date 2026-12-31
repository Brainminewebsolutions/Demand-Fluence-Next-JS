import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Clock,
  Crosshair,
  DollarSign,
  Globe,
  LineChart,
  TrendingUp,
} from "lucide-react";
import PageHero from "./PageHero";
import AnimatedCounter from "./AnimatedCounter";
import CardHexOverlay from "./CardHexOverlay";
import ServiceFaqTestimonials, { type ServiceFaq } from "./ServiceFaqTestimonials";

export type CityBenefit = {
  title: string;
  description: string;
};

export type CityPageProps = {
  city: string;
  heroTitle: string;
  heroIntro: string;
  heroImage: string;
  highlights: string[];
  unlockHeading: string;
  unlockCopy: string;
  pipelineHeading: string;
  pipelineCopy: string;
  benefits: CityBenefit[];
  audienceHeading: string;
  audienceCopy: string;
  audienceCta: string;
  whyHeading: string;
  whyCopy: string;
  whyBullets: string[];
  aiCopy: string;
  faqs?: ServiceFaq[];
};

const BENEFIT_ICONS = [Globe, DollarSign, TrendingUp, Clock, LineChart, Crosshair];

export default function CityLeadGenTemplate(props: CityPageProps) {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title={props.heroTitle}
        breadcrumbLabel={props.heroTitle}
        subtitle={props.heroIntro}
        backgroundImage={props.heroImage}
      />

      {/* 4 Highlight Pills + Unlock Value Counters */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16 space-y-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {props.highlights.map((item) => (
            <div
              key={item}
              className="bg-white rounded-xl border border-gray-200/90 px-4 py-4 flex items-center gap-3 shadow-xs"
            >
              <CheckCircle2 className="w-5 h-5 text-[#003366] shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-[#002244]">{item}</span>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-gray-200/90 p-7 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="w-10 h-0.5 bg-[#003366]" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#002244] leading-tight">
              {props.unlockHeading}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              {props.unlockCopy}
            </p>
            <div className="pt-2">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-[#003366] hover:bg-[#002244] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-sm transition-all hover:scale-[1.02]"
              >
                <span>Start Building a Stronger B2B Pipeline Today</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-[#f4f6f9] border border-gray-200 p-5 text-center">
              <div className="text-3xl font-bold text-[#003366]">
                <AnimatedCounter target={20} suffix="M+" />
              </div>
              <p className="text-xs font-medium text-[#54595f] mt-1">Worth Leads Generated</p>
            </div>
            <div className="rounded-xl bg-[#f4f6f9] border border-gray-200 p-5 text-center">
              <div className="text-3xl font-bold text-[#003366]">
                <AnimatedCounter target={300} suffix="+" />
              </div>
              <p className="text-xs font-medium text-[#54595f] mt-1">Businesses Supported</p>
            </div>
            <div className="rounded-xl bg-[#f4f6f9] border border-gray-200 p-5 text-center">
              <div className="text-3xl font-bold text-[#003366]">
                <AnimatedCounter target={40} suffix="%" />
              </div>
              <p className="text-xs font-medium text-[#54595f] mt-1">Lead Conversion Potential</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Benefits Grid with Hexagon Hover */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="max-w-3xl mb-10">
          <div className="w-10 h-0.5 bg-[#003366] mb-3" />
          <h2 className="text-2xl sm:text-3xl font-bold text-[#002244] mb-3">
            {props.pipelineHeading}
          </h2>
          <p className="text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
            {props.pipelineCopy}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {props.benefits.map((b, i) => {
            const Icon = BENEFIT_ICONS[i % BENEFIT_ICONS.length];
            return (
              <article
                key={b.title}
                className="group relative bg-white hover:bg-gradient-to-br hover:from-[#001f44] hover:via-[#003366] hover:to-[#0a4d8c] rounded-2xl border border-gray-200/90 hover:border-[#003366] overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <CardHexOverlay />
                <div className="relative z-10 p-7">
                  <div className="w-11 h-11 rounded-xl bg-[#eaf1f8] text-[#003366] flex items-center justify-center mb-4 group-hover:bg-white/15 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#002244] group-hover:text-white mb-2.5 transition-colors">
                    {b.title}
                  </h3>
                  <p className="text-sm text-[#54595f] group-hover:text-blue-100/95 leading-relaxed transition-colors">
                    {b.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Audience + City Hubs + AI-Driven Prospecting */}
      <section className="bg-white border-t border-gray-200/80 py-14 sm:py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-5">
            <div className="w-10 h-0.5 bg-[#003366]" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
              {props.audienceHeading}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              {props.audienceCopy}
            </p>
            <div className="pt-1">
              <Link
                href="/how-we-succeed"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#003366] hover:underline"
              >
                <span>{props.audienceCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="rounded-2xl bg-[#f4f6f9] border border-gray-200 p-6 space-y-3 mt-4">
              <div className="flex items-center gap-2.5 text-[#003366]">
                <BrainCircuit className="w-5 h-5" />
                <h3 className="text-lg font-bold text-[#002244]">
                  AI-Driven Lead Generation for Smarter Prospecting
                </h3>
              </div>
              <p className="text-sm text-[#54595f] leading-relaxed">{props.aiCopy}</p>
              <ul className="space-y-1.5 text-sm text-[#002244] font-medium pt-1">
                <li>• AI-Powered Audience Segmentation</li>
                <li>• Cross-Platform Intent Analysis</li>
                <li>• Predictive Lead Scoring</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#f8fafc] rounded-2xl border border-gray-200 p-7 sm:p-9 space-y-5">
            <h2 className="text-2xl font-bold text-[#002244]">{props.whyHeading}</h2>
            <p className="text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              {props.whyCopy}
            </p>
            <ul className="space-y-2.5">
              {props.whyBullets.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#002244]">
                  <CheckCircle2 className="w-4 h-4 text-[#003366] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ServiceFaqTestimonials faqs={props.faqs ?? []} />
    </div>
  );
}
