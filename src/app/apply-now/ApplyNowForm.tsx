"use client";

import { useState } from "react";
import { CheckCircle2, UploadCloud } from "lucide-react";

const INPUT_CLASS =
  "w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-[#1e242b] placeholder:text-gray-400 focus:border-[#003366] focus:ring-2 focus:ring-[#003366]/15 focus:outline-none transition-all";

const LABEL_CLASS = "block text-sm font-semibold text-[#002244] mb-1.5";

export default function ApplyNowForm() {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [phonenumber, setPhonenumber] = useState("");
  const [currentaddress, setCurrentaddress] = useState("");
  const [paramentaddress, setParamentaddress] = useState("");
  const [sameAddress, setSameAddress] = useState(false);
  const [education, setEducation] = useState("");
  const [stream, setStream] = useState("");
  const [workexperience, setWorkexperience] = useState("");
  const [join, setJoin] = useState("");
  const [currentCTC, setCurrentCTC] = useState("");
  const [expectedCTC, setExpectedCTC] = useState("");
  const [coverletter, setCoverletter] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSameAddressToggle = (checked: boolean) => {
    setSameAddress(checked);
    if (checked) {
      setParamentaddress(currentaddress);
    }
  };

  const handleCurrentAddressChange = (val: string) => {
    setCurrentaddress(val);
    if (sameAddress) {
      setParamentaddress(val);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const fd = new FormData();
      fd.set("firstname", firstname);
      fd.set("lastname", lastname);
      fd.set("email", email);
      fd.set("phonenumber", phonenumber);
      fd.set("currentaddress", currentaddress);
      fd.set("paramentaddress", paramentaddress);
      fd.set("checkaddress", sameAddress ? "yes" : "no");
      fd.set("education", education);
      fd.set("stream", stream);
      fd.set("workexperience", workexperience);
      fd.set("join", join);
      fd.set("currentCTC", currentCTC);
      fd.set("expectedCTC", expectedCTC);
      fd.set("coverletter", coverletter);
      if (resumeFile) fd.set("file-", resumeFile);

      const res = await fetch("/api/apply", { method: "POST", body: fd });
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
      <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center shadow-sm">
        <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-[#002244] mb-2">
          Application Submitted Successfully!
        </h3>
        <p className="text-sm sm:text-base text-[#54595f] max-w-md mx-auto mb-6">
          Thank you for applying to DemandFluence. Our HR &amp; leadership team will review your
          profile and reach out shortly.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="bg-[#003366] hover:bg-[#002244] text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors cursor-pointer"
        >
          Submit Another Application
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#eef2f6] rounded-2xl border border-gray-200/90 p-6 sm:p-10 shadow-sm space-y-5"
    >
      {/* Row 1: First Name / Last Name */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="firstname" className={LABEL_CLASS}>
            First Name <span className="text-red-500">*</span>
          </label>
          <input
            id="firstname"
            name="firstname"
            type="text"
            required
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
            placeholder="First Name"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="lastname" className={LABEL_CLASS}>
            Last Name <span className="text-red-500">*</span>
          </label>
          <input
            id="lastname"
            name="lastname"
            type="text"
            required
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
            placeholder="Last Name"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      {/* Row 2: Email / Phone Number */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className={LABEL_CLASS}>
            Email <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="phonenumber" className={LABEL_CLASS}>
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            id="phonenumber"
            name="phonenumber"
            type="tel"
            required
            value={phonenumber}
            onChange={(e) => setPhonenumber(e.target.value)}
            placeholder="Phone Number"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      {/* Row 3: Current Location */}
      <div>
        <label htmlFor="currentaddress" className={LABEL_CLASS}>
          Current Location (Area &amp; City only) <span className="text-red-500">*</span>
        </label>
        <input
          id="currentaddress"
          name="currentaddress"
          type="text"
          required
          value={currentaddress}
          onChange={(e) => handleCurrentAddressChange(e.target.value)}
          placeholder="e.g., Hadapsar, Pune"
          className={INPUT_CLASS}
        />
      </div>

      {/* Row 4: Permanent Location + Checkbox */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <label htmlFor="paramentaddress" className="text-sm font-semibold text-[#002244]">
            Permanent Location
          </label>
          <label
            htmlFor="checkaddress"
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#54595f] cursor-pointer select-none"
          >
            <input
              id="checkaddress"
              name="checkaddress"
              type="checkbox"
              checked={sameAddress}
              onChange={(e) => handleSameAddressToggle(e.target.checked)}
              className="w-4 h-4 rounded accent-[#003366]"
            />
            <span>If same as above address</span>
          </label>
        </div>
        <input
          id="paramentaddress"
          name="paramentaddress"
          type="text"
          value={paramentaddress}
          onChange={(e) => {
            setParamentaddress(e.target.value);
            if (sameAddress) setSameAddress(false);
          }}
          placeholder="e.g., Hadapsar, Pune"
          className={INPUT_CLASS}
        />
      </div>

      {/* Row 5: Education / Stream */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="education" className={LABEL_CLASS}>
            Education <span className="text-red-500">*</span>
          </label>
          <select
            id="education"
            name="education"
            required
            value={education}
            onChange={(e) => setEducation(e.target.value)}
            className={INPUT_CLASS}
          >
            <option value="">Please Select</option>
            <option value="Undergraduate">Undergraduate</option>
            <option value="Graduate">Graduate</option>
            <option value="Post Graduate">Post Graduate</option>
            <option value="Others">Others</option>
          </select>
        </div>
        <div>
          <label htmlFor="stream" className={LABEL_CLASS}>
            Stream <span className="text-red-500">*</span>
          </label>
          <input
            id="stream"
            name="stream"
            type="text"
            required
            value={stream}
            onChange={(e) => setStream(e.target.value)}
            placeholder="Please mention stream or field of education along with name of institute"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      {/* Row 6: Work Experience / Availability to join */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="workexperience" className={LABEL_CLASS}>
            Work Experience <span className="text-red-500">*</span>
          </label>
          <select
            id="workexperience"
            name="workexperience"
            required
            value={workexperience}
            onChange={(e) => setWorkexperience(e.target.value)}
            className={INPUT_CLASS}
          >
            <option value="">Please Select</option>
            <option value="Fresher - Looking to kick start">Fresher - Looking to kick start</option>
            <option value="0 to 1 year">0 to 1 year</option>
            <option value="1 to 3 years">1 to 3 years</option>
            <option value="3 to 5 years">3 to 5 years</option>
            <option value="5 years above">5 years above</option>
          </select>
        </div>
        <div>
          <label htmlFor="join" className={LABEL_CLASS}>
            Availability to join <span className="text-red-500">*</span>
          </label>
          <select
            id="join"
            name="join"
            required
            value={join}
            onChange={(e) => setJoin(e.target.value)}
            className={INPUT_CLASS}
          >
            <option value="">Please Select</option>
            <option value="Immediate">Immediate</option>
            <option value="Within 15 days">Within 15 days</option>
            <option value="Within 1 month">Within 1 month</option>
            <option value="More Than One Month">More Than One Month</option>
          </select>
        </div>
      </div>

      {/* Row 7: Current CTC / Expected CTC */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="currentCTC" className={LABEL_CLASS}>
            Current CTC (monthly in-hand)
          </label>
          <input
            id="currentCTC"
            name="currentCTC"
            type="text"
            value={currentCTC}
            onChange={(e) => setCurrentCTC(e.target.value)}
            placeholder="Current monthly net in-hand salary"
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="expectedCTC" className={LABEL_CLASS}>
            Expected CTC (monthly in-hand)
          </label>
          <input
            id="expectedCTC"
            name="expectedCTC"
            type="text"
            value={expectedCTC}
            onChange={(e) => setExpectedCTC(e.target.value)}
            placeholder="Expected monthly net in-hand salary"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      {/* Row 8: Cover Letter */}
      <div>
        <label htmlFor="coverletter" className={LABEL_CLASS}>
          Cover Letter <span className="text-red-500">*</span>
        </label>
        <textarea
          id="coverletter"
          name="coverletter"
          rows={4}
          required
          value={coverletter}
          onChange={(e) => setCoverletter(e.target.value)}
          placeholder="Typing..."
          className={INPUT_CLASS}
        />
      </div>

      {/* Row 9: Attach Resume (30% label / 70% upload on desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-3 pt-1">
        <label htmlFor="file-" className="md:col-span-4 text-sm font-semibold text-[#002244]">
          Attach Resume (Prefer PDF format) <span className="text-red-500">*</span>
        </label>
        <div className="md:col-span-8">
          <label
            htmlFor="file-"
            className="flex items-center gap-3 rounded-lg border border-dashed border-[#003366]/40 bg-white px-4 py-2.5 text-sm text-[#54595f] hover:border-[#003366] cursor-pointer transition-colors"
          >
            <UploadCloud className="w-5 h-5 text-[#003366] shrink-0" />
            <span className="truncate">
              {resumeFile ? resumeFile.name : "Choose PDF, DOC, or DOCX file (max 5 MB)"}
            </span>
            <input
              id="file-"
              name="file-"
              type="file"
              required
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)}
              className="sr-only"
            />
          </label>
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
        className="w-full bg-[#003366] hover:bg-[#002244] disabled:opacity-60 text-white font-semibold py-3.5 rounded-lg text-sm tracking-wider uppercase transition-all duration-200 hover:shadow-lg cursor-pointer"
      >
        {submitting ? "SUBMITTING APPLICATION..." : "APPLY NOW"}
      </button>
    </form>
  );
}
