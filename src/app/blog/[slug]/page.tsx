import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import BlogPostTemplate from "@/components/BlogPostTemplate";
import {
  getAdjacentPosts,
  getPublishedPost,
  getPublishedSlugs,
  getRecentPosts,
  getRedirectTarget,
} from "@/lib/posts";
import { buildPostMetadata } from "@/lib/post-metadata";

type Params = { slug: string };

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getPublishedSlugs("blog");
  return slugs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost("blog", slug);
  return post ? buildPostMetadata(post) : {};
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = await getPublishedPost("blog", slug);

  if (!post) {
    const target = await getRedirectTarget("blog", slug);
    if (target) permanentRedirect(target);
    notFound();
  }

  const [recentPosts, adjacent] = await Promise.all([
    getRecentPosts(5, post.id),
    getAdjacentPosts(post),
  ]);

  return (
    <BlogPostTemplate
      post={post}
      recentPosts={recentPosts}
      previousPost={adjacent.previous}
      nextPost={adjacent.next}
    />
  );
}
