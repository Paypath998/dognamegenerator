import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqAccordion } from "@/components/faq-accordion";
import { StructuredData } from "@/components/structured-data";
import { blogIndexFaqs, blogPosts } from "@/data/blog-posts";
import { blogIndexSchema } from "@/lib/blog-schema";
import { blogFeaturedPhotos } from "@/lib/dog-photos";
import { DogPhotoImage } from "@/components/dog-photo";
import { socialMetadata } from "@/lib/social-metadata";

const blogDescription =
  "Browse practical dog-naming guides on choosing a name, puppy routines, sounds, styles, personality, and common decisions. Find advice and related tools.";

export const metadata: Metadata = {
  title: { absolute: "Dog Naming Guides | DogNameGen" },
  description: blogDescription,
  alternates: {
    canonical: "/blog",
  },
  ...socialMetadata({
    title: "Dog Naming Guides | DogNameGen",
    description: blogDescription,
    path: "/blog",
    imageKind: "blog-index",
  }),
};

export default function BlogIndexPage() {
  return (
    <>
      <StructuredData data={blogIndexSchema(blogPosts)} />
      <div className="content-width blog-index-page">
        <Breadcrumbs
          items={[{ name: "Home", url: "/" }, { name: "Blog" }]}
        />
        <header className="blog-index-header">
          <h1>Dog Naming Guides</h1>
          <p>
            Explore original, practical guidance for choosing a name, getting
            a puppy settled, testing spoken sounds, and finding a style that
            feels right for your companion. Each article covers one naming
            question and links to tools for exploring ideas.
          </p>
        </header>
        <section aria-labelledby="blog-list-title">
          <h2 id="blog-list-title">Browse the guides</h2>
          <div className="blog-card-grid">
            {blogPosts.map((post) => (
              <article className="blog-card" key={post.slug}>
                <div className="blog-card-photo">
                  <DogPhotoImage
                    photo={blogFeaturedPhotos[post.slug]}
                    sizes="(max-width: 700px) 100vw, 33vw"
                  />
                </div>
                <h3>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="blog-card-meta">
                  By Tahir Faheem ·{" "}
                  <time dateTime={post.dateModified ?? "2026-12-14"}>
                    {new Date(
                      `${post.dateModified ?? "2026-12-14"}T00:00:00`,
                    ).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                </p>
                <p>{post.excerpt}</p>
                <Link
                  aria-label={`Read ${post.title}`}
                  className="blog-card-link"
                  href={`/blog/${post.slug}`}
                >
                  Read: {post.title}
                </Link>
              </article>
            ))}
          </div>
        </section>
        <section
          aria-labelledby="blog-index-faq-title"
          className="blog-index-faq"
        >
          <h2 id="blog-index-faq-title">Questions about the blog</h2>
          <FaqAccordion items={blogIndexFaqs} />
        </section>
      </div>
    </>
  );
}
