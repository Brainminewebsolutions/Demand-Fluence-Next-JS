import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import PageHero from "@/components/PageHero";
import ServiceFaqTestimonials, { type ServiceFaq } from "@/components/ServiceFaqTestimonials";

export const metadata: Metadata = {
  title: "Contact Verification Services | DemandFluence",
  description:
    "Keep your B2B CRM accurate and bounce-free with multi-step automated and manual contact verification services.",
};

const CHECKS = [
  "Identification of inaccurate contact information",
  "Pinpointing emails that can possibly trigger spam filters",
  "Classification of outdated contacts",
  "Identification of incomplete contact information",
  "Elimination of duplicate contacts from the database",
  "Identification of invalid domain names",
];

const FAQS: ServiceFaq[] = [
  {
    q: "What is contact verification?",
    a: "Contact verification ensures that your business database is up-to-date and accurate by confirming the validity of contact information.",
  },
  {
    q: "How do you verify contacts?",
    a: "We use a combination of automated tools and manual processes to verify email addresses, phone numbers, and job titles.",
  },
  {
    q: "What types of contacts do you verify?",
    a: "We verify B2B contacts, including decision-makers, influencers, and other key personnel across various industries.",
  },
  {
    q: "How long does the verification process take?",
    a: "The timeline depends on the size of your contact list, but we aim to deliver results within a few business days.",
  },
  {
    q: "How can verified contacts help my business?",
    a: "Verified contacts increase your sales efficiency, reduce bounce rates, and ensure your marketing efforts reach the right audience.",
  },
];

export default function ContactVerificationServicesPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="Contact Verification Services"
        breadcrumbLabel="Services › Contact Verification Services"
        subtitle="Eliminate bounced emails, decayed records, and dead numbers from your B2B database."
        backgroundImage="/images/contact-verification-services.jpg"
      />

      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="w-10 h-0.5 bg-[#003366] mb-3" />
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0a4d8c] mb-1.5">
                SERVICES
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
                Contact Verification Services
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              <p className="font-semibold text-[#002244]">
                Did you know that a dead contact won&apos;t respond to your email?
              </p>
              <p>
                Data validity decays by 7% every quarter, and if you&apos;re using a database
                that&apos;s a couple of years old, half of the list has already become
                inoperative.
              </p>
              <p>
                People keep changing their employers as well as positions, and often switch their
                email providers and contact details, causing data deterioration. At DemandFluence,
                we follow a diligent process to verify which contacts are valid so your sales and
                marketing teams invest their energy in real decision-makers.
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-[#003366] hover:bg-[#002244] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-md transition-all hover:scale-[1.02]"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Contact Our Team</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/contact-verification-services.jpg"
                alt="Contact Verification Services"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>

        {/* Checklist Card */}
        <div className="bg-white rounded-2xl border border-gray-200/90 p-7 sm:p-10 shadow-sm">
          <h3 className="text-xl sm:text-2xl font-bold text-[#002244] mb-2">
            Streamline Your Sales Strategy with Accurate Contact Data
          </h3>
          <p className="text-sm text-[#54595f] mb-6">
            Our B2B contact verification services cover every critical data hygiene checkpoint:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CHECKS.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl bg-[#f8fafc] border border-gray-200/80 p-4"
              >
                <CheckCircle2 className="w-5 h-5 text-[#003366] shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-[#002244]">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceFaqTestimonials faqs={FAQS} />
    </div>
  );
}
