"use client";

import React, { useEffect, useState } from "react";
import { X, CheckCircle2, MessageSquare } from "lucide-react";

export default function EnquireWidget() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [selectedRegions, setSelectedRegions] = useState<string[]>(["India"]);

  useEffect(() => {
    const handler = () => {
      setSubmitted(false);
      setError("");
      setOpen(true);
    };
    window.addEventListener("open-enquiry-modal", handler);
    return () => window.removeEventListener("open-enquiry-modal", handler);
  }, []);

  const toggleRegion = (region: string) => {
    setSelectedRegions((prev) =>
      prev.includes(region)
        ? prev.filter((item) => item !== region)
        : [...prev, region]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          form_name: "Enquire Now Modal",
          name,
          phone,
          email,
          websiteUrl,
          regions: selectedRegions,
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
      setName("");
      setPhone("");
      setEmail("");
      setWebsiteUrl("");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Sleek Vertical Sticky Enquire Now Tab */}
      <button
        type="button"
        onClick={() => {
          setSubmitted(false);
          setOpen(true);
        }}
        aria-label="Enquire Now"
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 group flex items-center gap-1.5 bg-[#003366] hover:bg-[#002244] text-white text-xs font-semibold tracking-wider px-2.5 py-5 rounded-l-xl shadow-xl border border-r-0 border-white/15 transition-all duration-300 hover:pr-3.5 cursor-pointer"
        style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
      >
        <MessageSquare className="w-3.5 h-3.5 rotate-90 text-blue-200 group-hover:text-white transition-colors" />
        <span>Enquire Now</span>
      </button>

      {/* Enquiry Popup Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4 animate-fade-in"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-gray-100 animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close modal"
              className="absolute right-4 top-4 p-1.5 rounded-full text-[#54595f] hover:bg-gray-100 hover:text-[#003366] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-xl font-bold text-[#003366]">
                  Thank You for Reaching Out!
                </h3>
                <p className="text-sm text-[#54595f]">
                  Our B2B lead generation specialists will contact you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="mt-4 bg-[#003366] hover:bg-[#002244] text-white px-7 py-2.5 rounded-full text-sm font-medium cursor-pointer transition-colors"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <div className="text-center mb-6">
                  <div className="w-8 h-0.5 bg-[#003366] mx-auto mb-3" />
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1e242b] pr-4">
                    Get High Quality Leads for Your Software Business
                  </h3>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#1e242b] mb-1">
                        Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Name"
                        className="w-full rounded-md border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#003366] focus:ring-1 focus:ring-[#003366] focus:outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1e242b] mb-1">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone Number"
                        className="w-full rounded-md border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#003366] focus:ring-1 focus:ring-[#003366] focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <span className="text-xs italic text-[#54595f]">
                      We never spam !
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 -mt-2">
                    <div>
                      <label className="block text-sm font-medium text-[#1e242b] mb-1">
                        Business Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="xyz@business.com"
                        className="w-full rounded-md border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#003366] focus:ring-1 focus:ring-[#003366] focus:outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#1e242b] mb-1">
                        Website URL <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        placeholder="Website URL"
                        className="w-full rounded-md border border-gray-300 px-3.5 py-2.5 text-sm focus:border-[#003366] focus:ring-1 focus:ring-[#003366] focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="pt-1">
                    <span className="block text-sm font-medium text-[#1e242b] mb-2">
                      Target Region : <span className="text-red-500">*</span>
                    </span>
                    <div className="flex flex-wrap gap-5 text-sm text-[#54595f]">
                      {["India", "United Arab Emirates", "Other"].map((item) => (
                        <label
                          key={item}
                          className="inline-flex items-center gap-2 cursor-pointer select-none"
                        >
                          <input
                            type="checkbox"
                            checked={selectedRegions.includes(item)}
                            onChange={() => toggleRegion(item)}
                            className="w-4 h-4 rounded accent-[#003366]"
                          />
                          <span>{item}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {error && (
                    <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#003366] hover:bg-[#002244] disabled:opacity-60 text-white font-semibold py-3 rounded-md text-sm tracking-wider uppercase transition-all duration-200 hover:shadow-md cursor-pointer mt-2"
                  >
                    {submitting ? "SUBMITTING..." : "SUBMIT"}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
