import type { Metadata } from "next";
import { ExternalLink, MapPin, Phone } from "lucide-react";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Get In Touch | DemandFluence",
  description:
    "Get in touch with DemandFluence in Pune or Mumbai for B2B lead generation, appointment setting, and demand generation services.",
};

export default function ContactUsPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      {/* Top Navy Hero */}
      <section className="bg-gradient-to-br from-[#001a35] via-[#002244] to-[#003366] text-white pt-16 pb-24 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-3">
            Get In Touch
          </h1>
          <p className="text-sm sm:text-base text-blue-100/90">
            Please fill in the form below and we will contact you very soon.
          </p>
        </div>
      </section>

      {/* Overlapping 3 Office & Contact Cards */}
      <section className="max-w-7xl mx-auto px-4 -mt-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Contact */}
          <div className="bg-white rounded-2xl border border-gray-200/90 p-6 shadow-md hover:shadow-xl transition-shadow flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#eaf1f8] text-[#003366] flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#002244] mb-1.5">Contact</h2>
              <p className="text-xs sm:text-sm text-[#54595f]">
                Number:{" "}
                <a href="tel:+917049000888" className="font-medium text-[#003366] hover:underline">
                  +91 7049 000 888
                </a>
              </p>
              <p className="text-xs sm:text-sm text-[#54595f] mt-0.5">
                Email:{" "}
                <a
                  href="mailto:hi@demandfluence.com"
                  className="font-medium text-[#003366] hover:underline"
                >
                  hi@demandfluence.com
                </a>
              </p>
            </div>
          </div>

          {/* Pune Main Office */}
          <div className="bg-white rounded-2xl border border-gray-200/90 p-6 shadow-md hover:shadow-xl transition-shadow flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#eaf1f8] text-[#003366] flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#002244] mb-1.5">Pune (Main Office)</h2>
              <p className="text-xs sm:text-sm text-[#54595f] leading-relaxed">
                Office # 303 &amp; 304, 3rd Floor, C-Wing, KPCT, Fatima Nagar, Wanowrie, Pune,
                Maharashtra, India Pin code -411013.
              </p>
            </div>
          </div>

          {/* Mumbai Office */}
          <div className="bg-white rounded-2xl border border-gray-200/90 p-6 shadow-md hover:shadow-xl transition-shadow flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#eaf1f8] text-[#003366] flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#002244] mb-1.5">Mumbai Office</h2>
              <p className="text-xs sm:text-sm text-[#54595f] leading-relaxed">
                Paradise Plot 15, Sai Fortune, A-1002, Sector 8, Ulwe, Navi Mumbai, Maharashtra
                410206
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Section: 3-Step Form + Sticky Map */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <ContactForm />
          </div>

          {/* Sticky Google Map on Scroll */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div className="bg-white rounded-2xl border border-gray-200/90 overflow-hidden shadow-md">
              <div className="aspect-[4/3] lg:aspect-[4/5] w-full bg-[#eaf1f8]">
                <iframe
                  title="DemandFluence Pune Office Map"
                  src="https://maps.google.com/maps?q=DemandFluence%20KPCT%20Fatima%20Nagar%20Wanowrie%20Pune&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="p-4 border-t border-gray-100 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-[#002244]">DemandFluence HQ</p>
                  <p className="text-[11px] text-[#54595f]">Wanowrie, Pune, Maharashtra</p>
                </div>
                <a
                  href="https://maps.app.goo.gl/xrpp6TFAG19V3LUs8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#003366] hover:underline shrink-0"
                >
                  Open Map
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
