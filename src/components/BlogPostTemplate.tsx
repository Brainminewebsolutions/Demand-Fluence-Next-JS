import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, ChevronRight, Clock, User } from "lucide-react";
import { postPath, type Post, type PostSummary } from "@/lib/posts";
import { buildAllSchemas, serializeJsonLd } from "@/lib/schema";
import { sanitizePostHtml } from "@/lib/sanitize";
import styles from "./BlogPostTemplate.module.css";

function formatDate(dateIso: string) {
  return new Date(dateIso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function estimateReadTime(html: string) {
  const words = html.replace(/<[^>]+>/g, " ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export default function BlogPostTemplate({
  post,
  recentPosts = [],
  previousPost = null,
  nextPost = null,
}: {
  post: Post;
  recentPosts?: PostSummary[];
  previousPost?: PostSummary | null;
  nextPost?: PostSummary | null;
}) {
  const date = post.published_at ?? post.updated_at;
  const formattedDate = formatDate(date);
  const readMinutes = estimateReadTime(post.content_html || "");
  const faqs = (post.faqs ?? []).filter((f) => f.question && f.answer);
  const schemas = buildAllSchemas({ ...post, faqs }, post.custom_schemas ?? []);

  return (
    <div className="bg-[#f4f6f9] min-h-screen py-8 sm:py-12 px-4">
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
        />
      ))}

      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#54595f] mb-6"
        >
          <Link href="/" className="hover:text-[#003366] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <Link href="/blog" className="hover:text-[#003366] transition-colors">
            Blogs
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-[#002244] font-medium line-clamp-1">{post.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Article Column */}
          <article className="lg:col-span-8 bg-white rounded-2xl border border-gray-200/90 p-6 sm:p-10 shadow-xs">
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#54595f] mb-4">
              <span className="px-3 py-1 rounded-full bg-[#eaf1f8] text-[#003366] font-semibold uppercase tracking-wide text-[11px]">
                Blog
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#0a4d8c]" />
                <time dateTime={date}>{formattedDate}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#0a4d8c]" />
                {post.author_name || "DemandFluence"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#0a4d8c]" />
                {readMinutes} min read
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold text-[#002244] leading-tight mb-6">
              {post.title}
            </h1>

            {post.featured_image_url && (
              <div className="mb-8 rounded-xl overflow-hidden bg-[#eaf1f8] border border-gray-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.featured_image_url}
                  alt={post.featured_image_alt || post.title}
                  className="w-full max-h-[460px] object-cover block"
                />
              </div>
            )}

            <div
              className={styles.body}
              dangerouslySetInnerHTML={{ __html: sanitizePostHtml(post.content_html) }}
            />

            {faqs.length > 0 && (
              <section className={styles.faq} aria-labelledby="faq-heading">
                <h2 id="faq-heading" className={styles.faqHeading}>
                  Frequently Asked Questions
                </h2>
                {faqs.map((faq, i) => (
                  <details key={i} className={styles.faqItem} open={i === 0}>
                    <summary className={styles.faqQuestion}>{faq.question}</summary>
                    <p className={styles.faqAnswer}>{faq.answer}</p>
                  </details>
                ))}
              </section>
            )}

            {/* Previous / Next Post Navigation */}
            {(previousPost || nextPost) && (
              <nav
                aria-label="Post navigation"
                className="mt-12 pt-8 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {previousPost ? (
                  <Link
                    href={postPath(previousPost.post_type, previousPost.slug)}
                    className="group flex flex-col justify-between p-4 rounded-xl border border-gray-200 bg-[#f8fafc] hover:bg-[#eaf1f8]/60 hover:border-[#003366]/30 transition-all"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#54595f] group-hover:text-[#003366] mb-1.5">
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Previous Post
                    </span>
                    <span className="text-sm font-bold text-[#002244] group-hover:text-[#0a4d8c] line-clamp-2">
                      {previousPost.title}
                    </span>
                  </Link>
                ) : (
                  <div />
                )}

                {nextPost ? (
                  <Link
                    href={postPath(nextPost.post_type, nextPost.slug)}
                    className="group flex flex-col justify-between text-left sm:text-right p-4 rounded-xl border border-gray-200 bg-[#f8fafc] hover:bg-[#eaf1f8]/60 hover:border-[#003366]/30 transition-all"
                  >
                    <span className="inline-flex items-center sm:justify-end gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#54595f] group-hover:text-[#003366] mb-1.5">
                      Next Post
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-sm font-bold text-[#002244] group-hover:text-[#0a4d8c] line-clamp-2">
                      {nextPost.title}
                    </span>
                  </Link>
                ) : (
                  <div />
                )}
              </nav>
            )}
          </article>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Recent Posts Widget (matching WP sidebar with thumbnail + title) */}
            {recentPosts.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-200/90 p-6 shadow-xs">
                <h2 className="text-lg font-bold text-[#002244] pb-3 mb-5 border-b border-gray-100 flex items-center gap-2">
                  <span className="w-1 h-5 rounded-full bg-[#003366] inline-block" />
                  Recent Posts
                </h2>
                <ul className="space-y-4">
                  {recentPosts.map((recent) => (
                    <li key={recent.id}>
                      <Link
                        href={postPath(recent.post_type, recent.slug)}
                        className="group flex items-start gap-3.5"
                      >
                        <div className="w-20 h-14 rounded-lg overflow-hidden bg-[#eaf1f8] shrink-0 border border-gray-100 flex items-center justify-center">
                          {recent.featured_image_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={recent.featured_image_url}
                              alt={recent.featured_image_alt || recent.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              loading="lazy"
                            />
                          ) : (
                            <span className="text-[10px] font-bold text-[#003366]">DF</span>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-semibold text-[#003366] group-hover:text-[#0a4d8c] group-hover:underline leading-snug line-clamp-2">
                            {recent.title}
                          </h3>
                          <time
                            dateTime={recent.published_at ?? recent.updated_at}
                            className="block text-[11px] text-[#54595f] mt-1"
                          >
                            {formatDate(recent.published_at ?? recent.updated_at)}
                          </time>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* DemandFluence Lead Gen CTA Card */}
            <div className="rounded-2xl bg-gradient-to-br from-[#002244] to-[#003366] text-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-200 mb-2">
                Grow Your Pipeline
              </p>
              <h3 className="text-lg font-bold text-white mb-2 leading-snug">
                Need Qualified B2B Leads for Your Business?
              </h3>
              <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed mb-5">
                Partner with DemandFluence for targeted appointment setting and demand generation.
              </p>
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center w-full bg-white text-[#003366] hover:bg-blue-50 font-semibold text-sm py-2.5 px-4 rounded-lg transition-colors"
              >
                Talk to Our Team
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
