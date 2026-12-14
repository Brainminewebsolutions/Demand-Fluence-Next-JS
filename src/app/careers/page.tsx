import type { Metadata } from "next";
import Link from "next/link";
import {
  Briefcase,
  ChevronsRight,
  Compass,
  FolderKanban,
  Handshake,
  LineChart,
  Megaphone,
  Quote,
  SearchCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import StatsCtaSection from "@/components/StatsCtaSection";

export const metadata: Metadata = {
  title: "Careers Offered | DemandFluence",
  description:
    "Explore career opportunities at DemandFluence across B2B lead generation, go-to-market strategy, business development, and client success.",
};

const ROLES = [
  { title: "Market and personnel search expert", icon: SearchCheck },
  { title: "Sales coordination and communication", icon: Megaphone },
  { title: "Go-to-market strategy", icon: Compass },
  { title: "Business development", icon: TrendingUp },
  { title: "Team management", icon: Users },
  { title: "Client relationship management", icon: Handshake },
  { title: "Project Management", icon: FolderKanban },
  { title: "Business Head", icon: LineChart },
];

const TESTIMONIALS = [
  {
    role: "– Senior Vice President",
    company:
      "At one of the largest independent providers of software testing and Quality Management services",
    quote:
      "I found this team to be extremely focused on work. They were able to open gates in some of the most critical accounts for us. What I liked best was the collaborative approach of work with the client which helped us in understanding their process, allowing us to give feedback and thereby achieving the goal.",
  },
  {
    role: "– Senior Marketing Manager",
    company:
      "An Indian MNC that provides business consulting, information technology, and software engineering services outsourcing services",
    quote:
      "We were one of the exhibitors at SISO event where Gunjan's team helped us book appointments with the right audience which resulted in a couple of big business opportunities. Splendid job right from pre to post-event support.",
  },
];

export default function CareersPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen">
      <PageHero
        title="Careers Offered"
        breadcrumbLabel="Careers Offered"
        subtitle="Build a meaningful career in B2B demand generation where performance, ownership, and creativity thrive."
        backgroundImage="/images/hero-careers.webp"
      />

      {/* Jobs Vs Careers Card */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        <div className="mb-8">
          <div className="w-10 h-0.5 bg-[#003366] mb-3" />
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0a4d8c] mb-1.5">
            CAREERS OFFERED
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#003366]">
            Explore Your Future with Our Career Offerings
          </h2>
        </div>

        <article className="bg-white rounded-2xl border border-gray-200/90 border-r-4 border-r-[#003366] p-7 sm:p-10 shadow-sm hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center gap-3.5 mb-4">
            <div className="w-11 h-11 rounded-xl bg-[#003366] text-white flex items-center justify-center shrink-0">
              <Briefcase className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-[#002244]">Jobs Vs Careers</h3>
          </div>
          <p className="text-sm sm:text-[15px] text-[#54595f] leading-relaxed">
            Fed up of routine and monotonous marketing and sales jobs? Quite possible, given the age
            of the regulated and established, hence conventional business industries. Be it
            Manufacturing, FMCG, Hospitality, Entertainment, Advertisement, PR, etc., the roles are
            too well defined to restrict yourself for attempting anything out of the box which is
            where all the excitement exists. Whereas, how you can market and sell in a technology
            industry is totally different. Have you seen any ad of a software company over
            television, radio, newspaper, billboards or other similar mediums? The answer is No, you
            haven&apos;t. Not even the giants do that. Because that&apos;s not how it works.
          </p>
        </article>
      </section>

      {/* Roles Grid */}
      <section className="bg-white border-y border-gray-200/80 py-14 sm:py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="w-10 h-0.5 bg-[#003366] mx-auto mb-3" />
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0a4d8c] mb-1.5">
              ROLES
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#002244]">
              Some of roles at DemandFluence in which you learn, perform, celebrate and grow!
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ROLES.map((role) => {
              const Icon = role.icon;
              return (
                <Link
                  key={role.title}
                  href="/apply-now"
                  className="group bg-[#f8fafc] hover:bg-white rounded-2xl border border-gray-200/90 hover:border-[#003366]/40 p-6 flex flex-col items-center text-center shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#eaf1f8] text-[#003366] flex items-center justify-center mb-4 group-hover:bg-[#003366] group-hover:text-white transition-colors duration-300">
                    <Icon className="w-6 h-6 stroke-[1.7]" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#002244] group-hover:text-[#003366] leading-snug">
                    {role.title}
                  </h3>
                </Link>
              );
            })}
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              href="/apply-now"
              className="inline-flex items-center gap-3 bg-[#003366] hover:bg-[#002244] text-white font-semibold text-sm tracking-wider px-7 py-3.5 rounded-full ring-2 ring-[#003366] ring-offset-2 transition-all hover:scale-105 shadow-md"
            >
              <span>APPLY NOW</span>
              <span className="w-7 h-7 rounded-full bg-white text-[#003366] flex items-center justify-center">
                <ChevronsRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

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
