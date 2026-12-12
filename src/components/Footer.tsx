import React from "react";
import { Building2, Phone, MapPin } from "lucide-react";
import { FOOTER_LINKS } from "@/data/homeData";

export default function Footer() {
  return (
    <footer id="footer" className="bg-[#1b1f24] text-gray-300">
      {/* Top Office & Contact Strip */}
      <div className="max-w-7xl mx-auto px-4 py-10 border-b border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex items-start gap-3.5">
            <Building2 className="w-8 h-8 text-gray-400 shrink-0 mt-1 stroke-[1.5]" />
            <div>
              <h3 className="text-white font-semibold text-sm mb-1.5">
                Pune (Main Office)
              </h3>
              <p className="text-xs leading-relaxed text-gray-400">
                Office # 303, 304 &amp; 305, 3rd Floor, C-Wing, KPCT. Fatima Nagar,
                Wanowrie. Pune, Maharashtra, India - 411013.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 lg:border-l lg:border-white/10 lg:pl-6">
            <Building2 className="w-8 h-8 text-gray-400 shrink-0 mt-1 stroke-[1.5]" />
            <div>
              <h3 className="text-white font-semibold text-sm mb-1.5">
                Mumbai Office
              </h3>
              <p className="text-xs leading-relaxed text-gray-400">
                Paradise Plot 15, Sai Fortune, A-1002, Sector 8, Ulwe, Navi Mumbai,
                Maharashtra, India - 410206
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 lg:border-l lg:border-white/10 lg:pl-6">
            <Phone className="w-8 h-8 text-gray-400 shrink-0 mt-1 stroke-[1.5]" />
            <div className="text-xs space-y-1.5 text-gray-400">
              <p>
                Number:{" "}
                <a
                  href="tel:+917049000888"
                  className="text-gray-200 hover:text-white"
                >
                  +91 7049 000 888
                </a>
              </p>
              <p>
                Email :{" "}
                <a
                  href="mailto:hi@demandfluence.com"
                  className="text-gray-200 hover:text-white"
                >
                  hi@demandfluence.com
                </a>
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 lg:border-l lg:border-white/10 lg:pl-6">
            <MapPin className="w-8 h-8 text-gray-400 shrink-0 mt-1 stroke-[1.5]" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-gray-400">
                GOOGLE MAP LINK
              </p>
              <a
                href="https://maps.google.com/?q=DemandFluence+Pune"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-medium text-gray-200 hover:text-white tracking-wide"
              >
                VISIT
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Navigation */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Our Story */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold text-base mb-4">Our Story</h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              {FOOTER_LINKS.ourStory.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services (4 sub-columns) */}
          <div className="lg:col-span-8">
            <h4 className="text-white font-semibold text-base mb-4">Services</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs text-gray-400">
              <ul className="space-y-2.5">
                {FOOTER_LINKS.servicesCol1.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2.5">
                {FOOTER_LINKS.servicesCol2.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2.5">
                {FOOTER_LINKS.servicesCol3.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2.5">
                {FOOTER_LINKS.servicesCol4.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Follow Us */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold text-base mb-4">Follow Us</h4>
            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/company/demandfluence/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="DemandFluence LinkedIn"
                className="hover:opacity-85 transition-opacity"
              >
                <img
                  src="https://www.demandfluence.com/wp-content/uploads/2025/12/icons8-linkedin.svg"
                  alt="LinkedIn"
                  className="w-8 h-8"
                />
              </a>
              <a
                href="https://www.google.com/search?q=DemandFluence"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="DemandFluence Google"
                className="hover:opacity-85 transition-opacity"
              >
                <img
                  src="https://www.demandfluence.com/wp-content/uploads/2025/12/icons8-google.svg"
                  alt="Google"
                  className="w-8 h-8"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-white/10 py-5 text-center text-xs text-gray-400">
        Copyrights &copy; | Demand Fluence | All Rights Reserved
      </div>
    </footer>
  );
}
