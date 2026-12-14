import Link from "next/link";
import type { Metadata } from "next";
import { getPublishedPostsPage, postPath, SITE_URL } from "@/lib/posts";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

export const POSTS_PER_PAGE = 12;

const TITLE = "Insights & B2B Growth Blog | DemandFluence";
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

export default async function BlogIndex({ page }: { page: number }) {
  const { posts, total } = await getPublishedPostsPage(page, POSTS_PER_PAGE);
  const totalPages = Math.max(1, Math.ceil(total / POSTS_PER_PAGE));

  return (
    <section className="py-16 px-4 bg-[#f4f6f9] min-h-[70vh]">
      <div className="max-w-7xl mx-auto">
        <header className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0a4d8c] mb-2">
            Insights &amp; Guides
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#002244] mb-3">
            DemandFluence Blog
          </h1>
          <p className="text-[#54595f] text-base leading-relaxed">{DESCRIPTION}</p>
        </header>

        {posts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
            <p className="text-[#54595f] text-base">New articles are coming soon.</p>
          </div>
        ) : (
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {posts.map((post) => {
              const dateIso = post.published_at ?? post.updated_at;
              const dateLabel = new Date(dateIso).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              });
              return (
                <li key={post.id} className="flex">
                  <Link
                    href={postPath(post.post_type, post.slug)}
                    className="group flex flex-col w-full bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <div className="aspect-[16/10] bg-[#eef3f8] overflow-hidden flex items-center justify-center">
                      {post.featured_image_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={post.featured_image_url}
                          alt={post.featured_image_alt || post.title}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                          loading="lazy"
                        />
                      ) : (
                        <span className="text-sm font-semibold text-[#003366]">DemandFluence</span>
                      )}
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-3 text-xs text-[#54595f] mb-2.5">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#eaf1f8] text-[#003366] font-semibold uppercase tracking-wide text-[11px]">
                          Blog
                        </span>
                        <time dateTime={dateIso}>{dateLabel}</time>
                      </div>
                      <h2 className="text-lg font-bold text-[#002244] group-hover:text-[#0a4d8c] transition-colors mb-2 line-clamp-2">
                        {post.title}
                      </h2>
                      {post.excerpt && (
                        <p className="text-sm text-[#54595f] line-clamp-3 mb-4 flex-1">
                          {post.excerpt}
                        </p>
                      )}
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#003366] mt-auto">
                        Read article <span aria-hidden="true">-&gt;</span>
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        {totalPages > 1 && (
          <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Blog pages">
            {page > 1 ? (
              <Link
                href={pageHref(page - 1)}
                className="px-3.5 py-2 rounded-lg border border-gray-300 bg-white text-sm font-medium text-[#003366] hover:bg-[#eaf1f8]"
                rel="prev"
              >
                Prev
              </Link>
            ) : (
              <span className="px-3.5 py-2 rounded-lg border border-gray-200 bg-gray-100 text-sm text-gray-400">
                Prev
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
                  className="px-3.5 py-2 rounded-lg bg-[#003366] text-white text-sm font-semibold"
                  aria-current="page"
                >
                  {p}
                </span>
              ) : (
                <Link
                  key={p}
                  href={pageHref(p)}
                  className="px-3.5 py-2 rounded-lg border border-gray-300 bg-white text-sm font-medium text-[#003366] hover:bg-[#eaf1f8]"
                >
                  {p}
                </Link>
              ),
            )}

            {page < totalPages ? (
              <Link
                href={pageHref(page + 1)}
                className="px-3.5 py-2 rounded-lg border border-gray-300 bg-white text-sm font-medium text-[#003366] hover:bg-[#eaf1f8]"
                rel="next"
              >
                Next
              </Link>
            ) : (
              <span className="px-3.5 py-2 rounded-lg border border-gray-200 bg-gray-100 text-sm text-gray-400">
                Next
              </span>
            )}
          </nav>
        )}
      </div>
    </section>
  );
}
