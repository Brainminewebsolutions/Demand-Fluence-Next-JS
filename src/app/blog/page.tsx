import BlogIndex, { blogMetadata } from "./BlogIndex";

export const metadata = blogMetadata(1);
export const revalidate = 3600;

export default function BlogIndexPage() {
  return <BlogIndex page={1} />;
}
