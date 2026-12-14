import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPostPage, getBlogPostMeta } from "@/components/blog-post";
import { blogPosts, getBlogPostBySlug } from "@/data/blog-posts";

type BlogPostRouteProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    notFound();
  }
  return getBlogPostMeta(post);
}

export default async function BlogPostRoute({
  params,
}: BlogPostRouteProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    notFound();
  }
  return <BlogPostPage post={post} />;
}
