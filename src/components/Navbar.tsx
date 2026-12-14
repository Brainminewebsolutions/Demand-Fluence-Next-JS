"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  Search,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  ChevronsRight,
  MapPin,
  Calculator,
  BookOpen,
  MessageSquareQuote,
  FileText,
  Briefcase,
  Users,
  ShieldCheck,
  Bug,
  LineChart,
  Bot,
  Truck,
  Laptop,
  Cloud,
  Headphones,
  UserCheck,
  Megaphone,
  GitBranch,
  Layers,
} from "lucide-react";
import { NAV_MENUS, BLOG_POSTS } from "@/data/homeData";

const TECH_ICONS: Record<string, React.ReactNode> = {
  ShieldCheck: <ShieldCheck className="w-4 h-4 text-[#003366] shrink-0" />,
  Bug: <Bug className="w-4 h-4 text-[#003366] shrink-0" />,
  LineChart: <LineChart className="w-4 h-4 text-[#003366] shrink-0" />,
  Bot: <Bot className="w-4 h-4 text-[#003366] shrink-0" />,
  Truck: <Truck className="w-4 h-4 text-[#003366] shrink-0" />,
  Laptop: <Laptop className="w-4 h-4 text-[#003366] shrink-0" />,
  Cloud: <Cloud className="w-4 h-4 text-[#003366] shrink-0" />,
  Headphones: <Headphones className="w-4 h-4 text-[#003366] shrink-0" />,
  UserCheck: <UserCheck className="w-4 h-4 text-[#003366] shrink-0" />,
  Megaphone: <Megaphone className="w-4 h-4 text-[#003366] shrink-0" />,
  GitBranch: <GitBranch className="w-4 h-4 text-[#003366] shrink-0" />,
  Layers: <Layers className="w-4 h-4 text-[#003366] shrink-0" />,
};

const RESOURCE_ICONS: Record<string, React.ReactNode> = {
  Calculator: <Calculator className="w-6 h-6 text-[#003366] shrink-0 stroke-[1.6]" />,
  BookOpen: <BookOpen className="w-6 h-6 text-[#003366] shrink-0 stroke-[1.6]" />,
  MessageSquareQuote: (
    <MessageSquareQuote className="w-6 h-6 text-[#003366] shrink-0 stroke-[1.6]" />
  ),
};

const JOIN_ICONS: Record<string, React.ReactNode> = {
  FileText: <FileText className="w-5 h-5 text-[#003366] shrink-0 stroke-[1.6]" />,
  Briefcase: <Briefcase className="w-5 h-5 text-[#003366] shrink-0 stroke-[1.6]" />,
  Users: <Users className="w-5 h-5 text-[#003366] shrink-0 stroke-[1.6]" />,
};

type MenuKey = "whoWeAre" | "whatWeDo" | "technologies" | "resources" | "joinUs" | null;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<MenuKey>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const openEnquiry = () => {
    window.dispatchEvent(new CustomEvent("open-enquiry-modal"));
  };

  const closeMenu = () => setActiveDropdown(null);

  return (
    <header
      className="sticky top-0 z-40 w-full bg-white shadow-sm"
      onMouseLeave={closeMenu}
    >
      {/* Top Utility Bar */}
      <div className="bg-[#003366] text-white text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="hidden lg:flex items-center gap-6">
            <span className="font-light tracking-wide text-blue-100">
              Unveiling Tangible Insights &amp; Outcomes
            </span>
            <span className="text-white/40">|</span>
            <span className="font-medium text-white">
              &ldquo;Inside Story: How B2B Lead Generation Companies Operate !&rdquo;
            </span>
          </div>

          <div className="flex items-center justify-between w-full lg:w-auto gap-4 sm:gap-6">
            <button
              onClick={openEnquiry}
              className="inline-flex items-center gap-1.5 text-white hover:text-blue-200 font-medium transition-colors cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-pink-300 animate-pulse inline-block" />
              Let&apos;s Talk
            </button>

            <div className="flex items-center gap-4 text-xs">
              <a
                href="tel:+917049000888"
                className="inline-flex items-center gap-1.5 hover:text-blue-200 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>+91 7049 000 888</span>
              </a>
              <a
                href="mailto:hi@demandfluence.com"
                className="hidden sm:inline-flex items-center gap-1.5 hover:text-blue-200 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>hi@demandfluence.com</span>
              </a>
              <button
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label="Toggle search"
                className="p-1 hover:text-blue-200 transition-colors cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {searchOpen && (
          <div className="bg-[#002244] border-t border-white/10 px-4 py-2.5">
            <div className="max-w-7xl mx-auto flex items-center gap-2">
              <input
                type="search"
                placeholder="Search B2B lead generation services, blogs, or technologies..."
                className="w-full max-w-md rounded-md bg-white/10 px-3 py-1.5 text-sm text-white placeholder:text-blue-200/70 focus:outline-none focus:ring-1 focus:ring-blue-300"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="text-xs text-blue-200 hover:text-white px-2 py-1 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Main Navigation Bar */}
      <div className="relative bg-white">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center shrink-0">
            <img
              src="/images/logo.png"
              alt="DemandFluence Logo"
              className="h-12 w-auto object-contain transition-transform duration-200 hover:scale-[1.02]"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7 text-[15px] font-medium text-[#003366]">
            {(
              [
                { key: "whoWeAre", label: "Who we are" },
                { key: "whatWeDo", label: "What we do" },
                { key: "technologies", label: "Technologies" },
                { key: "resources", label: "Resources" },
                { key: "joinUs", label: "Join us" },
              ] as { key: Exclude<MenuKey, null>; label: string }[]
            ).map((item) => {
              const isActive = activeDropdown === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onMouseEnter={() => setActiveDropdown(item.key)}
                  onClick={() =>
                    setActiveDropdown((prev) =>
                      prev === item.key ? null : item.key
                    )
                  }
                  className={`py-7 inline-flex items-center gap-1 transition-colors cursor-pointer border-b-2 ${
                    isActive
                      ? "border-[#003366] text-[#002244]"
                      : "border-transparent hover:text-[#0a4d8c]"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isActive ? "rotate-180" : ""
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right CTA & Badge */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <button
              onClick={openEnquiry}
              className="bg-[#003366] hover:bg-[#002244] text-white text-sm font-medium px-6 py-2.5 rounded-full transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
            >
              Contact Us
            </button>
            <img
              src="https://www.demandfluence.com/wp-content/uploads/2025/12/SiliconIndia01-removebg-preview.png"
              alt="SiliconIndia 10 Most Promising Sales and Marketing"
              className="h-10 w-auto object-contain"
            />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-md text-[#003366] hover:bg-gray-100 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Full-Width Mega Menus */}
        {activeDropdown && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-white/98 backdrop-blur-md border-t border-gray-100 shadow-2xl z-50 animate-fade-in">
            <div className="max-w-7xl mx-auto px-6 py-7">
              {/* 1. WHO WE ARE MEGA MENU */}
              {activeDropdown === "whoWeAre" && (
                <div>
                  <div className="flex items-center gap-3 pb-3 mb-5 border-b border-[#003366]/60">
                    <span className="w-7 h-7 rounded-full border border-[#003366] flex items-center justify-center text-[#003366]">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                    <h3 className="text-lg font-medium text-[#1e242b]">
                      Who we are
                    </h3>
                  </div>
                  <div className="grid grid-cols-4 gap-8">
                    <div>
                      <h4 className="text-base font-medium text-[#003366] mb-3">
                        {NAV_MENUS.whoWeAre.col1Heading}
                      </h4>
                      <ul className="space-y-2.5 text-sm text-[#1e242b]">
                        {NAV_MENUS.whoWeAre.col1.map((link) => {
                          const isExternal = link.href.startsWith("http");
                          return (
                            <li key={link.label}>
                              <a
                                href={link.href}
                                target={isExternal ? "_blank" : undefined}
                                rel={isExternal ? "noopener noreferrer" : undefined}
                                onClick={closeMenu}
                                className="hover:text-[#003366] hover:translate-x-1 inline-block transition-all"
                              >
                                {link.label}
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-base font-medium text-[#003366] mb-3">
                        {NAV_MENUS.whoWeAre.col2Heading}
                      </h4>
                      <ul className="space-y-2.5 text-sm text-[#1e242b]">
                        {NAV_MENUS.whoWeAre.col2.map((link) => (
                          <li key={link.label}>
                            <a
                              href={link.href}
                              onClick={closeMenu}
                              className="hover:text-[#003366] hover:translate-x-1 inline-block transition-all"
                            >
                              {link.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-8">
                      <ul className="space-y-3 text-sm text-[#1e242b]">
                        {NAV_MENUS.whoWeAre.col3.map((link) => (
                          <li key={link.label}>
                            <a
                              href={link.href}
                              onClick={closeMenu}
                              className="hover:text-[#003366] hover:translate-x-1 inline-block transition-all"
                            >
                              {link.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-start gap-3 pt-1">
                      <MapPin className="w-9 h-9 text-[#003366] stroke-[1.5] shrink-0" />
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-[#54595f]">
                          GOOGLE MAP LINK
                        </p>
                        <a
                          href="https://maps.app.goo.gl/xrpp6TFAG19V3LUs8"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-lg font-medium text-[#003366] hover:underline"
                        >
                          VISIT
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 2. WHAT WE DO (SERVICES) MEGA MENU */}
              {activeDropdown === "whatWeDo" && (
                <div>
                  <div className="flex items-center gap-3 pb-3 mb-5 border-b border-[#003366]/60">
                    <span className="w-7 h-7 rounded-full border border-[#003366] flex items-center justify-center text-[#003366]">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                    <h3 className="text-lg font-medium text-[#1e242b]">
                      Services
                    </h3>
                  </div>
                  <div className="grid grid-cols-5 gap-6">
                    {NAV_MENUS.whatWeDoColumns.map((col) => (
                      <div key={col.heading}>
                        <h4 className="text-[15px] font-medium text-[#003366] mb-3.5">
                          {col.heading}
                        </h4>
                        <ul className="space-y-2.5 text-[13px] text-[#1e242b]">
                          {col.items.map((item) => (
                            <li key={item.label}>
                              <a
                                href={item.href}
                                onClick={closeMenu}
                                className={`hover:text-[#003366] hover:translate-x-1 inline-block transition-all ${
                                  item.bold
                                    ? "font-semibold text-[#003366]"
                                    : ""
                                }`}
                              >
                                {item.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. TECHNOLOGIES MEGA MENU */}
              {activeDropdown === "technologies" && (
                <div>
                  <div className="flex items-center gap-3 pb-3 mb-5 border-b border-[#003366]/60">
                    <span className="w-7 h-7 rounded-full border border-[#003366] flex items-center justify-center text-[#003366]">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                    <h3 className="text-lg font-medium text-[#1e242b]">
                      Technologies We Generate Leads For
                    </h3>
                  </div>
                  <div className="grid grid-cols-2 gap-x-10 gap-y-3">
                    {NAV_MENUS.technologies.map((tech) => (
                      <a
                        key={tech.label}
                        href={tech.href}
                        onClick={closeMenu}
                        className="flex items-center gap-3 py-1.5 text-sm text-[#003366] hover:text-[#0a4d8c] hover:translate-x-1 transition-all"
                      >
                        {TECH_ICONS[tech.iconName]}
                        <span>{tech.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. RESOURCES MEGA MENU */}
              {activeDropdown === "resources" && (
                <div>
                  <div className="flex items-center gap-3 pb-3 mb-5 border-b border-[#003366]/60">
                    <span className="w-7 h-7 rounded-full border border-[#003366] flex items-center justify-center text-[#003366]">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                    <h3 className="text-lg font-medium text-[#1e242b]">
                      Resources
                    </h3>
                  </div>
                  <div className="grid grid-cols-12 gap-8 items-start">
                    <div className="col-span-4 space-y-5 pt-2">
                      {NAV_MENUS.resources.links.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={closeMenu}
                          className="flex items-center gap-4 text-[15px] text-[#003366] hover:translate-x-1 transition-all"
                        >
                          {RESOURCE_ICONS[item.iconName]}
                          <span>{item.label}</span>
                        </a>
                      ))}
                    </div>

                    <div className="col-span-8">
                      <h4 className="text-base font-medium text-[#003366] mb-4">
                        Latest Blogs
                      </h4>
                      <div className="space-y-3">
                        {BLOG_POSTS.map((post) => (
                          <a
                            key={post.title}
                            href="#blog"
                            onClick={closeMenu}
                            className="flex items-center justify-between gap-4 group p-1.5 rounded-lg hover:bg-blue-50/60 transition-colors"
                          >
                            <span className="text-sm text-[#003366] group-hover:underline line-clamp-1">
                              {post.title}
                            </span>
                            <img
                              src={post.image}
                              alt={post.title}
                              className="w-16 h-10 rounded-md object-cover shrink-0 shadow-xs"
                            />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 5. JOIN US MEGA MENU */}
              {activeDropdown === "joinUs" && (
                <div>
                  <div className="flex items-center gap-3 pb-3 mb-5 border-b border-[#003366]/60">
                    <span className="w-7 h-7 rounded-full border border-[#003366] flex items-center justify-center text-[#003366]">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                    <h3 className="text-lg font-medium text-[#1e242b]">
                      Join Us
                    </h3>
                  </div>
                  <div className="grid grid-cols-12 gap-6 items-center">
                    <div className="col-span-4 space-y-5">
                      {NAV_MENUS.joinUs.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={closeMenu}
                          className="flex items-center gap-4 text-[15px] text-[#003366] hover:translate-x-1 transition-all"
                        >
                          {JOIN_ICONS[item.iconName]}
                          <span>{item.label}</span>
                        </a>
                      ))}
                    </div>

                    <div className="col-span-4 flex justify-center">
                      <img
                        src="https://www.demandfluence.com/wp-content/uploads/2025/12/We-are-hiring-1024x535.png"
                        alt="We are hiring - Join our team"
                        className="h-28 w-auto object-contain"
                      />
                    </div>

                    <div className="col-span-4 flex justify-center">
                      <Link
                        href="/apply-now"
                        onClick={closeMenu}
                        className="inline-flex items-center gap-3 bg-[#003366] hover:bg-[#002244] text-white font-semibold text-sm tracking-wider px-6 py-3 rounded-full ring-2 ring-[#003366] ring-offset-2 transition-all hover:scale-105 cursor-pointer shadow-md"
                      >
                        <span>APPLY NOW</span>
                        <span className="w-7 h-7 rounded-full bg-white text-[#003366] flex items-center justify-center">
                          <ChevronsRight className="w-4 h-4" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3 shadow-lg">
          <a
            href="#about"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-medium text-[#003366]"
          >
            Who we are
          </a>
          <a
            href="#services-deep-dive"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-medium text-[#003366]"
          >
            What we do
          </a>
          <a
            href="#personalized-grid"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-medium text-[#003366]"
          >
            Technologies
          </a>
          <a
            href="#blog"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-medium text-[#003366]"
          >
            Resources &amp; Blogs
          </a>
          <a
            href="#faq"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-medium text-[#003366]"
          >
            FAQs
          </a>
          <button
            onClick={() => {
              setMobileOpen(false);
              openEnquiry();
            }}
            className="w-full bg-[#003366] text-white text-sm font-medium py-2.5 rounded-full cursor-pointer"
          >
            Contact Us
          </button>
        </div>
      )}
    </header>
  );
}
