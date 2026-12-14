"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

const REGIONS = ["India", "United Arab Emirates", "Other"];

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

export default function ContactForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [regions, setRegions] = useState<string[]>(["India"]);
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [solutions, setSolutions] = useState<string[]>([]);
  const [comments, setComments] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const toggleItem = (list: string[], setList: (v: string[]) => void, item: string) => {
    setList(list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const combinedMessage = [
        solutions.length ? `Solutions: ${solutions.join(", ")}` : null,
        comments ? `Comments: ${comments}` : null,
      ]
        .filter(Boolean)
        .join("\n\n");

      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          form_name: "Contact Us Page",
          name: `${firstName} ${lastName}`.trim(),
          phone,
          email,
          websiteUrl,
          regions,
          message: combinedMessage,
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

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200/90 p-10 text-center shadow-sm">
        <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-[#002244] mb-2">
          Thank You for Reaching Out!
        </h3>
        <p className="text-sm sm:text-base text-[#54595f] max-w-md mx-auto mb-6">
          Our B2B lead generation specialists have received your message and will contact you very
          soon.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFirstName("");
            setLastName("");
            setPhone("");
            setEmail("");
            setWebsiteUrl("");
            setSolutions([]);
            setComments("");
          }}
          className="bg-[#003366] hover:bg-[#002244] text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-gray-200/90 p-6 sm:p-9 shadow-sm space-y-8"
    >
      {/* Step 1: Your details */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-[#003366] text-white text-xs font-bold flex items-center justify-center shrink-0">
            1
          </span>
          <h2 className="text-lg font-bold text-[#002244]">Your details</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="contact-first-name" className="block text-xs font-semibold text-[#002244] mb-1.5">
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              id="contact-first-name"
              type="text"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First Name"
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="contact-last-name" className="block text-xs font-semibold text-[#002244] mb-1.5">
              Last Name <span className="text-red-500">*</span>
            </label>
            <input
              id="contact-last-name"
              type="text"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last Name"
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#002244] mb-1.5">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              id="contact-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone Number"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-[#002244] mb-1.5">
            Business Email <span className="text-red-500">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="xyz@business.com"
            className={INPUT_CLASS}
          />
          <p className="text-right text-xs italic text-[#54595f] mt-1">We never spam !</p>
        </div>
      </div>

      {/* Step 2: Your target */}
      <div className="space-y-4 pt-2 border-t border-gray-100">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-[#003366] text-white text-xs font-bold flex items-center justify-center shrink-0">
            2
          </span>
          <h2 className="text-lg font-bold text-[#002244]">Your target</h2>
        </div>

        <div>
          <span className="block text-xs font-semibold text-[#002244] mb-2">
            Target Region : <span className="text-red-500">*</span>
          </span>
          <div className="flex flex-wrap gap-2.5">
            {REGIONS.map((item) => {
              const checked = regions.includes(item);
              return (
                <label
                  key={item}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-medium cursor-pointer transition-colors ${
                    checked
                      ? "bg-[#eaf1f8] border-[#003366] text-[#003366]"
                      : "bg-white border-gray-300 text-[#54595f] hover:border-[#003366]/50"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleItem(regions, setRegions, item)}
                    className="w-3.5 h-3.5 rounded accent-[#003366]"
                  />
                  <span>{item}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="contact-website" className="block text-xs font-semibold text-[#002244] mb-1.5">
            Website URL <span className="text-red-500">*</span>
          </label>
          <input
            id="contact-website"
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
            {SOLUTIONS.map((item) => {
              const checked = solutions.includes(item);
              return (
                <label
                  key={item}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs cursor-pointer transition-colors ${
                    checked
                      ? "bg-[#eaf1f8] border-[#003366] text-[#003366] font-medium"
                      : "bg-white border-gray-300 text-[#54595f] hover:border-[#003366]/50"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleItem(solutions, setSolutions, item)}
                    className="w-3.5 h-3.5 rounded accent-[#003366]"
                  />
                  <span>{item}</span>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      {/* Step 3: Your message */}
      <div className="space-y-4 pt-2 border-t border-gray-100">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-[#003366] text-white text-xs font-bold flex items-center justify-center shrink-0">
            3
          </span>
          <h2 className="text-lg font-bold text-[#002244]">Your message</h2>
        </div>

        <div>
          <label htmlFor="contact-comments" className="block text-xs font-semibold text-[#002244] mb-1.5">
            Comments <span className="text-red-500">*</span>
          </label>
          <textarea
            id="contact-comments"
            rows={4}
            required
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            placeholder="Comments"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto sm:min-w-[240px] bg-[#003366] hover:bg-[#002244] disabled:opacity-60 text-white font-semibold py-3.5 px-8 rounded-lg text-sm tracking-wider uppercase transition-all duration-200 hover:shadow-lg cursor-pointer"
      >
        {submitting ? "SUBMITTING..." : "SUBMIT"}
      </button>
    </form>
  );
}
