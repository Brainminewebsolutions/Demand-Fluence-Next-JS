"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

const REGIONS = ["India", "Middle East", "Other"];

const SOLUTIONS = [
  "AI & Automation",
  "Cyber & Security",
  "QA & Testing",
  "Data Analytics & BI",
  "Supply Chain & Logistics",
  "Cloud & DevSecOps",
  "Enterprise Applications & SaaS",
  "Custom Development (Website, Mobile App)",
  "HR Tech",
  "Other Technology",
];

const INPUT_CLASS =
  "w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-[#1e242b] placeholder:text-gray-400 focus:border-[#003366] focus:ring-2 focus:ring-[#003366]/15 focus:outline-none transition-all";

export default function ServiceEnquirySection({
  heading = "Engage with Quality Leads Ready to Convert",
  subHeading = "Boost Engagement and Reach Your Audience with DemandFluence!",
  description1 = "Identifying the right audience is the foundation of business growth. At DemandFluence, we help you do exactly that through data-driven digital marketing strategies built around measurable results. Every campaign is aligned to your specific goals—never a generic template.",
  description2 = "Connect with your target audience, enhance engagement, and turn more prospects into sales qualified leads. Contact DemandFluence today to transform your digital presence.",
  formName = "Service Page Enquiry",
}: {
  heading?: string;
  subHeading?: string;
  description1?: string;
  description2?: string;
  formName?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [regions, setRegions] = useState<string[]>(["India"]);
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [solutions, setSolutions] = useState<string[]>([]);
  const [comments, setComments] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const toggle = (list: string[], setList: (v: string[]) => void, item: string) => {
    setList(list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const message = [
        solutions.length ? `Solutions: ${solutions.join(", ")}` : null,
        comments ? `Comments: ${comments}` : null,
      ]
        .filter(Boolean)
        .join("\n\n");

      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          form_name: formName,
          name,
          email,
          phone,
          websiteUrl,
          regions,
          message,
          page_title: document.title,
          page_url: window.location.href,
          referrer: document.referrer,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-white border-t border-gray-200/80 py-14 sm:py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-2xl sm:text-3xl lg:text-4xl font-bold text-[#004488] mb-10 sm:mb-12">
          {heading}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Copy */}
          <div className="lg:col-span-5 space-y-5 lg:pt-4">
            <div className="w-10 h-0.5 bg-[#003366]" />
            <h3 className="text-2xl sm:text-3xl font-bold text-[#002244] leading-snug">
              {subHeading}
            </h3>
            <p className="text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              {description1}
            </p>
            <p className="text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
              {description2}
            </p>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-2xl border border-gray-200 bg-[#f8fafc] p-10 text-center shadow-md">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                <h4 className="text-xl font-bold text-[#002244] mb-2">
                  Thank You for Reaching Out!
                </h4>
                <p className="text-sm text-[#54595f] mb-5">
                  Our B2B lead generation specialists will contact you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setPhone("");
                    setWebsiteUrl("");
                    setSolutions([]);
                    setComments("");
                  }}
                  className="bg-[#003366] hover:bg-[#002244] text-white text-sm font-semibold px-6 py-2.5 rounded-lg cursor-pointer"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-xl space-y-4"
              >
                <div>
                  <label className="block text-xs font-semibold text-[#002244] mb-1">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Name"
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#002244] mb-1">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#002244] mb-1">
                    Contact <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Contact"
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#002244] mb-2">
                    Target Region : <span className="text-red-500">*</span>
                  </span>
                  <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-[#1e242b]">
                    {REGIONS.map((r) => (
                      <label key={r} className="inline-flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={regions.includes(r)}
                          onChange={() => toggle(regions, setRegions, r)}
                          className="w-4 h-4 rounded accent-[#003366]"
                        />
                        <span>{r}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#002244] mb-1">
                    Website URL <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    placeholder="Website URL"
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#002244] mb-2">
                    Solutions You Want to Generate Leads For?
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SOLUTIONS.map((s) => {
                      const checked = solutions.includes(s);
                      return (
                        <label
                          key={s}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-xs cursor-pointer transition-colors ${
                            checked
                              ? "bg-[#eaf1f8] border-[#003366] text-[#003366] font-medium"
                              : "bg-white border-gray-300 text-[#54595f]"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggle(solutions, setSolutions, s)}
                            className="w-3.5 h-3.5 rounded accent-[#003366]"
                          />
                          <span>{s}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#002244] mb-1">
                    Comments
                  </label>
                  <textarea
                    rows={3}
                    value={comments}
                    onChange={(e) => setComments(e.target.value)}
                    placeholder="Comments"
                    className={INPUT_CLASS}
                  />
                </div>

                {error && (
                  <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#003366] hover:bg-[#002244] disabled:opacity-60 text-white font-semibold py-3 rounded-lg text-sm tracking-wider uppercase transition-all cursor-pointer"
                >
                  {submitting ? "SUBMITTING..." : "SUBMIT"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
