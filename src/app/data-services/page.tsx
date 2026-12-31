import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronDown, Database, Quote } from "lucide-react";
import PageHero from "@/components/PageHero";
import StatsCtaSection from "@/components/StatsCtaSection";

export const metadata: Metadata = {
  title: "Data Services | DemandFluence",
  description:
    "Accurate, verified B2B target databases: list building, contact discovery, contact verification, data cleansing, CRM cleansing, and account deep profiling.",
};

const CAPABILITIES = [
  "List Building",
  "Contact Discovery",
  "Contact Verification",
  "Data Cleansing",
  "CRM Cleansing",
  "Account Deep Profiling",
];

const FAQS = [
  {
    q: "1. What are data services?",
    a: "Data services refer to a range of solutions designed to collect, process, analyze, and manage data to support business decisions, improve operational efficiency, and gain insights. These services can include data integration, data analytics, data warehousing, and data visualization, among others.",
  },
  {
    q: "2. How can data services help my business?",
    a: "Data services can help your business by transforming raw data into actionable insights. With detailed analytics, reporting, and visualization, businesses can make informed decisions, improve efficiency, optimize marketing strategies, and ultimately drive growth.",
  },
  {
    q: "3. What types of data do you work with?",
    a: "We work with various types of data, including customer data, transactional data, operational data, and financial data. Whether it's structured or unstructured data, we can help you extract valuable insights from it to drive better business decisions.",
  },
  {
    q: "4. Is my data secure with your services?",
    a: "Absolutely! We prioritize the security and privacy of your data. Our data handling processes adhere to industry best practices and compliance standards to ensure that your sensitive information is protected at all times.",
  },
  {
    q: "5. How do I get started with your data services?",
    a: "Getting started is simple. You can reach out to us through the contact form or schedule a consultation. We'll assess your needs and tailor a solution that suits your business objectives.",
  },
  {
    q: "6. What is the pricing for your data services?",
    a: "Pricing varies depending on the complexity and scope of the services you need. After discussing your requirements, we will provide a customized quote based on the specific services and resources required.",
  },
  {
    q: "7. Can you integrate data services with our existing systems?",
    a: "Yes, our team specializes in integrating data services with your existing systems and platforms. We ensure seamless data flow across your tools, enhancing the overall efficiency and effectiveness of your operations.",
  },
  {
    q: "8. How long does it take to see results from data services?",
    a: "The timeline depends on the type of data services being implemented. For analytics and reporting, you may start seeing insights within weeks. For more complex services, like data warehousing or custom integrations, the process may take a few months.",
  },
  {
    q: "9. Do you provide ongoing support for your data services?",
    a: "Yes, we offer ongoing support to ensure your data solutions continue to meet your business needs. Our support includes regular maintenance, updates, and troubleshooting to ensure optimal performance.",
  },
  {
    q: "10. Can data services help with data visualization?",
    a: "Yes, data visualization is a key component of our services. We help businesses present complex data in easy-to-understand charts, graphs, and dashboards, making it easier for decision-makers to interpret and act upon the data.",
  },
];

const TESTIMONIALS = [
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

export default function DataServicesPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      {/* Hero */}
      <PageHero
        title="Data Services"
        breadcrumbLabel="Services › Data Services"
        subtitle="Build an accurate, verified B2B target database at the heart of every high-converting campaign."
        backgroundImage="/images/data-services-inner.jpg"
      />

      {/* Main Intro Section */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="w-10 h-0.5 bg-[#003366] mb-3" />
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0a4d8c] mb-1.5">
                SERVICES
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#002244] leading-tight">
                Data Services
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              <p>
                Let&apos;s say you&apos;ve endowed in developing marketing teams, followed by
                powerful sales teams, followed by delivery teams and so on. You&apos;ve also
                invested in market research and probably made the finest solutions so far.
              </p>
              <p className="font-medium text-[#002244]">
                But did you know that all this could be in vain if you don&apos;t have the right
                target database in the first place?
              </p>
              <p>
                Having an accurate and top quality target database is the heart of any marketing
                campaign and the most critical factor for success.
              </p>
              <p>
                DemandFluence provides all that you need for a perfect database. Our solutions
                include list building, contact discovery, contact verification, data cleansing, CRM
                cleansing and account deep profiling.
              </p>
            </div>

            {/* Capability Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap}
                  className="flex items-center gap-2 rounded-lg bg-white border border-gray-200 px-3 py-2 text-xs font-semibold text-[#002244] shadow-2xs"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#003366] shrink-0" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2.5 bg-[#003366] hover:bg-[#002244] text-white font-semibold text-sm px-6 py-3.5 rounded-full shadow-md transition-all duration-200 hover:scale-[1.02]"
              >
                <Database className="w-4 h-4" />
                <span>Leverage Our Data Expertise</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative w-full max-w-lg">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-5 -right-5 w-28 h-28 rounded-full border-4 border-dotted border-[#0a4d8c]/35 pointer-events-none"
              />
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/data-services-inner.jpg"
                  alt="DemandFluence B2B Data Services and Analytics"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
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
            {FAQS.map((item, idx) => (
              <details
                key={item.q}
                open={idx === 0}
                className="group rounded-xl border border-gray-200 bg-[#f8fafc] open:bg-white open:border-[#003366]/30 open:shadow-sm transition-all"
              >
                <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none font-semibold text-sm sm:text-base text-[#002244]">
                  <span>{item.q}</span>
                  <ChevronDown className="w-4 h-4 text-[#003366] shrink-0 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <div className="px-5 pb-4 text-sm text-[#54595f] leading-relaxed border-t border-gray-100 pt-3">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Shared Animated Counters + Floating CTA */}
      <StatsCtaSection />

      {/* Testimonials */}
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
          {TESTIMONIALS.map((item) => (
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
    </div>
  );
}
