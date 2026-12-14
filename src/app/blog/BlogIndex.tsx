import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, Calendar, ArrowUpRight } from "lucide-react";
import { getPublishedPostsPage, postPath, SITE_URL } from "@/lib/posts";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

export const POSTS_PER_PAGE = 12;

const TITLE = "Blogs | DemandFluence";
const DESCRIPTION =
  "Actionable B2B lead generation strategies, appointment setting insights, and demand generation guides from the DemandFluence team.";

export function pageHref(page: number) {
  return page <= 1 ? "/blog" : `/blog/page/${page}`;
}

export function blogMetadata(page: number): Metadata {
  const url = `${SITE_URL}${pageHref(page)}`;
  const title = page > 1 ? `${TITLE} - Page ${page}` : TITLE;
  return {
    title,
    description: DESCRIPTION,
    alternates: { canonical: url },
    openGraph: { title, description: DESCRIPTION, url, images: [DEFAULT_OG_IMAGE] },
    twitter: {
      card: "summary_large_image",
      title,
      description: DESCRIPTION,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

function pageList(current: number, total: number): (number | "gap")[] {
  const pages = new Set([1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out: (number | "gap")[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push("gap");
    out.push(p);
  });
  return out;
}

function formatDate(dateIso: string) {
  return new Date(dateIso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogIndex({ page }: { page: number }) {
  const { posts, total } = await getPublishedPostsPage(page, POSTS_PER_PAGE);
  const totalPages = Math.max(1, Math.ceil(total / POSTS_PER_PAGE));

  const featuredPost = page === 1 && posts.length > 0 ? posts[0] : null;
  const gridPosts = featuredPost ? posts.slice(1) : posts;

  return (
    <div className="bg-[#f4f6f9] min-h-[75vh]">
      {/* Hero Banner matching existing WP style with modern polish */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#001a35] via-[#003366] to-[#0a4d8c] text-white py-16 sm:py-20 px-4">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 25%, #ffffff 1px, transparent 1px), radial-gradient(circle at 80% 75%, #ffffff 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
        <div className="relative max-w-7xl mx-auto text-center">
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-blue-100/90 mb-3"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-blue-200/70" />
            <span className="text-white font-medium">Blogs</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-3">
            Blogs
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-blue-100/90 leading-relaxed">
            {DESCRIPTION}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        {posts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center shadow-xs">
            <p className="text-[#54595f] text-base">New articles are coming soon.</p>
          </div>
        ) : (
          <>
            {/* Featured Latest Post Spotlight (Page 1) */}
            {featuredPost && (
              <section className="mb-12">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-lg font-bold text-[#002244] flex items-center gap-2">
                    <span className="w-1.5 h-5 rounded-full bg-[#003366] inline-block" />
                    Latest Article
                  </h2>
                  <span className="text-xs font-medium text-[#54595f]">
                    {total} {total === 1 ? "article" : "articles"} published
                  </span>
                </div>

                <Link
                  href={postPath(featuredPost.post_type, featuredPost.slug)}
                  className="group grid grid-cols-1 lg:grid-cols-12 bg-white rounded-2xl border border-gray-200/90 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[320px] bg-[#eaf1f8] overflow-hidden flex items-center justify-center">
                    {featuredPost.featured_image_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={featuredPost.featured_image_url}
                        alt={featuredPost.featured_image_alt || featuredPost.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    ) : (
                      <span className="text-base font-semibold text-[#003366]">DemandFluence</span>
                    )}
                  </div>
                  <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#54595f] mb-4">
                      <span className="px-3 py-1 rounded-full bg-[#eaf1f8] text-[#003366] font-semibold uppercase tracking-wide text-[11px]">
                        Featured
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#0a4d8c]" />
                        <time dateTime={featuredPost.published_at ?? featuredPost.updated_at}>
                          {formatDate(featuredPost.published_at ?? featuredPost.updated_at)}
                        </time>
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#002244] group-hover:text-[#0a4d8c] transition-colors leading-snug mb-4">
                      {featuredPost.title}
                    </h3>
                    {featuredPost.excerpt && (
                      <p className="text-[#54595f] text-sm sm:text-base leading-relaxed line-clamp-3 mb-6">
                        {featuredPost.excerpt}
                      </p>
                    )}
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#003366] group-hover:gap-2.5 transition-all">
                      Read Article
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </section>
            )}

            {/* Blog Cards Grid */}
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {gridPosts.map((post) => {
                const dateIso = post.published_at ?? post.updated_at;
                return (
                  <li key={post.id} className="flex">
                    <Link
                      href={postPath(post.post_type, post.slug)}
                      className="group flex flex-col w-full bg-white rounded-2xl border border-gray-200/90 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                    >
                      <div className="aspect-[16/10] bg-[#eaf1f8] overflow-hidden flex items-center justify-center relative">
                        {post.featured_image_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={post.featured_image_url}
                            alt={post.featured_image_alt || post.title}
                            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                            loading="lazy"
                          />
                        ) : (
                          <span className="text-sm font-semibold text-[#003366]">DemandFluence</span>
                        )}
                      </div>
                      <div className="p-6 flex flex-col flex-1">
                        <div className="flex items-center gap-2.5 text-xs text-[#54595f] mb-3">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#eaf1f8] text-[#003366] font-semibold uppercase tracking-wide text-[11px]">
                            Blog
                          </span>
                          <span>•</span>
                          <time dateTime={dateIso}>{formatDate(dateIso)}</time>
                        </div>
                        <h2 className="text-lg font-bold text-[#002244] group-hover:text-[#0a4d8c] transition-colors mb-2.5 line-clamp-2 leading-snug">
                          {post.title}
                        </h2>
                        {post.excerpt && (
                          <p className="text-sm text-[#54595f] line-clamp-2 mb-5 leading-relaxed">
                            {post.excerpt}
                          </p>
                        )}
                        <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                          <span className="font-bold tracking-wider uppercase text-[#003366] group-hover:text-[#0a4d8c] inline-flex items-center gap-1">
                            READ MORE <span aria-hidden="true">»</span>
                          </span>
                          <span className="text-[#54595f]">{post.author_name || "DemandFluence"}</span>
                        </div>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            className="mt-14 flex flex-wrap items-center justify-center gap-2"
            aria-label="Blog pages"
          >
            {page > 1 ? (
              <Link
                href={pageHref(page - 1)}
                className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-sm font-medium text-[#003366] hover:bg-[#eaf1f8] transition-colors"
                rel="prev"
              >
                ‹ Prev
              </Link>
            ) : (
              <span className="px-4 py-2 rounded-lg border border-gray-200 bg-gray-100 text-sm text-gray-400">
                ‹ Prev
              </span>
            )}

            {pageList(page, totalPages).map((p, i) =>
              p === "gap" ? (
                <span key={`gap-${i}`} className="px-2 text-gray-400">
                  ...
                </span>
              ) : p === page ? (
                <span
                  key={p}
                  className="px-4 py-2 rounded-lg bg-[#003366] text-white text-sm font-semibold shadow-xs"
                  aria-current="page"
                >
                  {p}
                </span>
              ) : (
                <Link
                  key={p}
                  href={pageHref(p)}
                  className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-sm font-medium text-[#003366] hover:bg-[#eaf1f8] transition-colors"
                >
                  {p}
                </Link>
              ),
            )}

            {page < totalPages ? (
              <Link
                href={pageHref(page + 1)}
                className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-sm font-medium text-[#003366] hover:bg-[#eaf1f8] transition-colors"
                rel="next"
              >
                Next ›
              </Link>
            ) : (
              <span className="px-4 py-2 rounded-lg border border-gray-200 bg-gray-100 text-sm text-gray-400">
                Next ›
              </span>
            )}
          </nav>
        )}
      </div>
    </div>
  );
}
