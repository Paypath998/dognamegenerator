import Link from "next/link";
import { BlogIllustration } from "@/components/blog-illustration";
import { DogPhotoImage } from "@/components/dog-photo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqAccordion } from "@/components/faq-accordion";
import { StructuredData } from "@/components/structured-data";
import {
  getRelatedBlogPosts,
  type BlogPost as BlogPostContent,
} from "@/data/blog-posts";
import {
  getBlogPostFaqs,
  getBlogPostSections,
} from "@/data/blog-depth";
import {
  blogFeaturedPhotos,
  blogSupplementalPhotos,
} from "@/lib/dog-photos";
import { blogPostingSchema } from "@/lib/schema";
import { socialMetadata } from "@/lib/social-metadata";

const publishedAt = "2026-12-14";
const siteUrl = "https://dognamegenerator.online";

export function BlogPostPage({ post }: { post: BlogPostContent }) {
  const relatedPosts = getRelatedBlogPosts(post);
  const sections = getBlogPostSections(post);
  const faqs = getBlogPostFaqs(post);
  const featuredPhoto = blogFeaturedPhotos[post.slug];
  const supplementalPhotos = blogSupplementalPhotos[post.slug];
  if (!supplementalPhotos) {
    throw new Error(`Missing supplemental dog photos for blog post: ${post.slug}`);
  }
  const bodyIllustrations = new Map([
    [
      0,
      {
        caption: post.inContentIllustrations[0].caption,
        photo: supplementalPhotos[0],
      },
    ],
    [
      2,
      {
        caption: post.inContentIllustrations[1].caption,
        photo: supplementalPhotos[1],
      },
    ],
  ]);
  const postUrl = `${siteUrl}/blog/${post.slug}`;

  return (
    <>
      <StructuredData
        data={blogPostingSchema({
          name: post.title,
          url: postUrl,
          description: post.description,
          image: new URL(featuredPhoto.src, siteUrl).toString(),
          datePublished: publishedAt,
          dateModified: post.dateModified ?? publishedAt,
        })}
      />
      <div className="content-width blog-breadcrumbs">
        <Breadcrumbs
          items={[
            { name: "Home", url: "/" },
            { name: "Blog", url: "/blog" },
            { name: post.title },
          ]}
        />
      </div>
      <article className="content-width blog-article">
        <header className="blog-article-header">
          <p className="blog-eyebrow">Dog naming guide</p>
          <h1>{post.title}</h1>
          <p className="blog-summary">{post.summary}</p>
          <p className="blog-byline">
            By Tahir Faheem <span aria-hidden="true">·</span>{" "}
            {post.dateModified ? (<>Updated <time dateTime={post.dateModified}>December 23, 2026</time></>) : (<time dateTime={publishedAt}>December 14, 2026</time>)}
          </p>
          <figure className="blog-feature-photo">
            <DogPhotoImage
              photo={featuredPhoto}
              priority
              sizes="(max-width: 700px) 100vw, 920px"
            />
            <figcaption>{post.title}</figcaption>
          </figure>
        </header>

        <aside aria-label="Related name tools" className="blog-tool-box">
          <h2>Explore related name tools</h2>
          <p>{post.toolsIntro}</p>
          <p>
            Start with the main <Link href="/">Dog Name Generator</Link> to
            generate and compare names for your dog.
          </p>
          <ul>
            {post.toolLinks.map((tool) => (
              <li key={tool.href}>
                <Link href={tool.href}>{tool.label}</Link>
                <span>{tool.reason}</span>
              </li>
            ))}
          </ul>
        </aside>

        {post.answerBox && (
          <aside aria-label="Quick answer" className="blog-answer-box">
            <p>{post.answerBox}</p>
          </aside>
        )}

        {post.nameList?.map((group) => (
          <section className="blog-name-list" key={group.heading}>
            <h2>{group.heading}</h2>
            <table className="blog-name-table">
              <thead><tr><th scope="col">Name</th><th scope="col">Why it works</th></tr></thead>
              <tbody>
                {group.names.map((item) => (
                  <tr key={item.name}><th scope="row">{item.name}</th><td>{item.note}</td></tr>
                ))}
              </tbody>
            </table>
          </section>
        ))}

        <div className="blog-article-body">
          {sections.map((section, index) => {
            const illustration = bodyIllustrations.get(index);
            return (
              <section className="blog-content-section" key={section.heading}>
                <h2>{section.heading}</h2>
                {section.subheading && <h3>{section.subheading}</h3>}
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {illustration && (
                  <BlogIllustration
                    caption={illustration.caption}
                    photo={illustration.photo}
                  />
                )}
              </section>
            );
          })}
        </div>

        <section
          aria-labelledby="related-reading-title"
          className="blog-related-section"
        >
          <h2 id="related-reading-title">Related reading</h2>
          <ul className="blog-related-list">
            {relatedPosts.map((related) => (
              <li key={related.slug}>
                <Link href={`/blog/${related.slug}`}>{related.title}</Link>
                <p>{related.excerpt}</p>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="blog-faq-title"
          className="blog-faq-section"
        >
          <h2 id="blog-faq-title">Frequently asked questions</h2>
          <FaqAccordion items={faqs} />
        </section>

        <aside aria-labelledby="author-title" className="blog-author-box">
          <h2 id="author-title">About the author</h2>
          <p>
            Tahir Faheem writes practical dog-naming guidance for the Dog Name Generator.
            He focuses on clear, original advice that helps owners make a
            thoughtful choice for their companion.
          </p>
          <p>
            Contact{" "}
            <a href="mailto:supportwebmaster899@gmail.com">
              supportwebmaster899@gmail.com
            </a>{" "}
            with naming questions or corrections.
          </p>
        </aside>

        <aside aria-label="Name generator" className="blog-final-cta">
          <div>
            <h2>Ready to make a shortlist?</h2>
            <p>
              Use the dog name tool to explore ideas, then compare your
              favorites against the advice in this guide.
            </p>
          </div>
          <Link className="blog-primary-link" href="/">
            Dog Name Generator
          </Link>
        </aside>
      </article>
    </>
  );
}

export function getBlogPostMeta(post: BlogPostContent) {
  const social = socialMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    imageKind: "blog-post",
    type: "article",
  });

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      ...social.openGraph,
      type: "article" as const,
      publishedTime: publishedAt,
      modifiedTime: post.dateModified ?? publishedAt,
      authors: ["Tahir Faheem"],
    },
    twitter: social.twitter,
  };
}
