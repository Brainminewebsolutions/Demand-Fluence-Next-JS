// Imports all published WordPress posts and their featured thumbnail images
// from https://www.demandfluence.com into Supabase (posts + blog-images bucket).
//
//   node --env-file=.env.local scripts/import-wp-blogs.mts
//
// Safe to re-run: upserts posts on (post_type, slug) and storage objects on path.
import { createClient } from "@supabase/supabase-js";
import sanitizeHtml from "sanitize-html";

const WP_BASE = (process.env.WP_URL || "https://www.demandfluence.com").replace(/\/$/, "");
const PER_PAGE = 50;

const url = process.env.SUPABASE_URL;
const secretKey = process.env.SUPABASE_SECRET_KEY;
if (!url || !secretKey) {
  console.error("SUPABASE_URL and SUPABASE_SECRET_KEY must be set in .env.local");
  process.exit(1);
}

const supabase = createClient(url, secretKey, { auth: { persistSession: false } });

const SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [
    "p", "br", "h2", "h3", "h4", "strong", "b", "em", "i", "u", "s",
    "ul", "ol", "li", "blockquote", "a", "img", "hr", "code", "pre", "span",
  ],
  allowedAttributes: {
    a: ["href", "target", "rel", "title"],
    img: ["src", "alt", "title", "width", "height", "loading"],
    span: ["style"],
  },
  allowedStyles: {
    span: {
      color: [
        /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i,
        /^[a-z]{3,20}$/i,
        /^rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*(?:,\s*(?:0|1|0?\.\d+)\s*)?\)$/i,
      ],
    },
  },
  allowedSchemes: ["https", "http", "mailto", "tel"],
  allowedSchemesByTag: { img: ["https"] },
  allowProtocolRelative: false,
  transformTags: {
    a: (tagName, attribs) => {
      if (attribs.target === "_blank") {
        attribs.rel = "noopener noreferrer";
      } else {
        delete attribs.target;
      }
      return { tagName, attribs };
    },
    img: (tagName, attribs) => ({
      tagName,
      attribs: { ...attribs, loading: "lazy" },
    }),
  },
};

function decodeEntities(text: string): string {
  return text
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&rsquo;|&lsquo;/g, "'")
    .replace(/&rdquo;|&ldquo;/g, '"')
    .replace(/&ndash;/g, "-")
    .replace(/&mdash;/g, "--")
    .replace(/&hellip;/g, "...");
}

function stripTags(html: string): string {
  return decodeEntities(html.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeSlug(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-")
    .slice(0, 100);
}

function sniffImage(bytes: Uint8Array): { ext: string; mime: string } | null {
  const ascii = (start: number, end: number) => String.fromCharCode(...bytes.slice(start, end));
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return { ext: "jpg", mime: "image/jpeg" };
  if (bytes[0] === 0x89 && ascii(1, 4) === "PNG") return { ext: "png", mime: "image/png" };
  if (ascii(0, 4) === "GIF8") return { ext: "gif", mime: "image/gif" };
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return { ext: "webp", mime: "image/webp" };
  if (ascii(4, 8) === "ftyp" && ["avif", "avis"].includes(ascii(8, 12))) return { ext: "avif", mime: "image/avif" };
  return null;
}

async function uploadThumbnail(sourceUrl: string, slug: string): Promise<string | null> {
  try {
    const res = await fetch(sourceUrl, { signal: AbortSignal.timeout(20_000) });
    if (!res.ok) return sourceUrl;
    const bytes = new Uint8Array(await res.arrayBuffer());
    if (bytes.length === 0 || bytes.length > 4 * 1024 * 1024) return sourceUrl;

    const kind = sniffImage(bytes);
    if (!kind) return sourceUrl;

    const storagePath = `wp-import/${slug}.${kind.ext}`;
    const { error } = await supabase.storage.from("blog-images").upload(storagePath, bytes, {
      contentType: kind.mime,
      cacheControl: "31536000",
      upsert: true,
    });
    if (error) return sourceUrl;

    const { data } = supabase.storage.from("blog-images").getPublicUrl(storagePath);
    return data.publicUrl;
  } catch {
    return sourceUrl;
  }
}

type WpPost = {
  id: number;
  slug: string;
  date_gmt?: string;
  date: string;
  title?: { rendered?: string };
  excerpt?: { rendered?: string };
  content?: { rendered?: string };
  yoast_head_json?: {
    title?: string;
    description?: string;
    og_title?: string;
    og_description?: string;
  };
  _embedded?: {
    author?: Array<{ name?: string }>;
    "wp:featuredmedia"?: Array<{
      source_url?: string;
      alt_text?: string;
    }>;
  };
};

async function main() {
  console.log(`Fetching WordPress posts from ${WP_BASE}...`);

  const firstRes = await fetch(`${WP_BASE}/wp-json/wp/v2/posts?_embed&per_page=${PER_PAGE}&page=1`);
  if (!firstRes.ok) {
    throw new Error(`WordPress API returned HTTP ${firstRes.status}`);
  }
  const totalPages = Number(firstRes.headers.get("x-wp-totalpages") || "1");
  const totalPosts = Number(firstRes.headers.get("x-wp-total") || "0");
  console.log(`Found ${totalPosts} posts across ${totalPages} pages.`);

  const allPosts: WpPost[] = await firstRes.json();

  for (let page = 2; page <= totalPages; page++) {
    const res = await fetch(`${WP_BASE}/wp-json/wp/v2/posts?_embed&per_page=${PER_PAGE}&page=${page}`);
    if (!res.ok) {
      console.warn(`Warning: page ${page} returned HTTP ${res.status}, skipping.`);
      continue;
    }
    const batch: WpPost[] = await res.json();
    allPosts.push(...batch);
    console.log(`Fetched page ${page}/${totalPages} (${allPosts.length}/${totalPosts} posts)`);
  }

  let imported = 0;
  let imagesUploaded = 0;
  let failed = 0;

  for (let i = 0; i < allPosts.length; i++) {
    const wp = allPosts[i];
    const title = stripTags(wp.title?.rendered || "").slice(0, 200);
    const slug = normalizeSlug(wp.slug || title || `post-${wp.id}`);
    if (!title || !slug) {
      failed++;
      continue;
    }

    const excerpt = stripTags(wp.excerpt?.rendered || "").slice(0, 500);
    const contentHtml = sanitizeHtml(wp.content?.rendered || "", SANITIZE_OPTIONS).slice(0, 500_000);
    const authorName = (wp._embedded?.author?.[0]?.name || "DemandFluence").trim().slice(0, 100);

    const media = wp._embedded?.["wp:featuredmedia"]?.[0];
    const rawThumbUrl = media?.source_url || null;
    const altText = (media?.alt_text || title).trim().slice(0, 300);

    let featuredImageUrl: string | null = null;
    if (rawThumbUrl) {
      featuredImageUrl = await uploadThumbnail(rawThumbUrl, slug);
      if (featuredImageUrl && featuredImageUrl.includes("/blog-images/")) {
        imagesUploaded++;
      }
    }

    const publishedAt = wp.date_gmt
      ? new Date(`${wp.date_gmt}Z`).toISOString()
      : new Date(wp.date).toISOString();

    const row = {
      post_type: "blog",
      status: "published",
      title,
      slug,
      excerpt,
      content_html: contentHtml,
      author_name: authorName,
      featured_image_url: featuredImageUrl,
      featured_image_alt: altText,
      published_at: publishedAt,
      meta_title: (wp.yoast_head_json?.title || "").trim().slice(0, 120),
      meta_description: (wp.yoast_head_json?.description || "").trim().slice(0, 320),
      og_title: (wp.yoast_head_json?.og_title || "").trim().slice(0, 120),
      og_description: (wp.yoast_head_json?.og_description || "").trim().slice(0, 320),
      og_image_url: featuredImageUrl,
    };

    const { error } = await supabase.from("posts").upsert(row, { onConflict: "post_type,slug" });
    if (error) {
      failed++;
      console.error(`Failed [${slug}]: ${error.message}`);
    } else {
      imported++;
    }

    if ((i + 1) % 25 === 0 || i + 1 === allPosts.length) {
      console.log(`Progress: ${i + 1}/${allPosts.length} (imported: ${imported}, images uploaded: ${imagesUploaded}, failed: ${failed})`);
    }
  }

  console.log(`\nDone! Imported ${imported} posts (${imagesUploaded} thumbnails uploaded to Supabase, ${failed} failed).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
