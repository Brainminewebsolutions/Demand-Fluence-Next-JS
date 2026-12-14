import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function PageHero({
  title,
  breadcrumbLabel,
  subtitle,
  backgroundImage,
}: {
  title: string;
  breadcrumbLabel?: string;
  subtitle?: string;
  backgroundImage?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[#001a35] text-white py-20 sm:py-24 px-4">
      {backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: `url('${backgroundImage}')` }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-[#001a35]/50 via-[#002244]/45 to-[#003366]/45 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto text-center drop-shadow-sm">
        <nav
          aria-label="Breadcrumb"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-blue-100/95 mb-3"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-blue-200/80" />
          <span className="text-white font-medium">{breadcrumbLabel ?? title}</span>
        </nav>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-3">
          {title}
        </h1>
        {subtitle && (
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-blue-100/95 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
