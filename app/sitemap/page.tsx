import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqAccordion } from "@/components/faq-accordion";
import { StructuredData } from "@/components/structured-data";
import { blogPosts } from "@/data/blog-posts";
import { TOOL_ROUTES } from "@/lib/tool-routes";
import { webPageSchema } from "@/lib/schema";

const sitemapFaqs = [
  {
    question: "Which pages are included in this sitemap?",
    answer:
      "It lists the home page, five name generators, the blog index, and all published dog-naming guides. The XML sitemap and llms.txt provide the same current page list in machine-readable formats.",
  },
  {
    question: "Where can I find the XML sitemap?",
    answer:
      "Use the XML sitemap link on this page to open the machine-readable list of the site's current tool and blog pages.",
  },
];

export const metadata: Metadata = {
  title: "HTML Sitemap",
  description:
    "Browse DogNameGen's home page, five name tools, and dog-naming blog guides. Open the XML sitemap or llms.txt for machine-readable site information.",
  alternates: {
    canonical: "/sitemap",
  },
};

export default function HtmlSitemapPage() {
  return (
    <>
      <StructuredData
        data={webPageSchema({
          name: "HTML Sitemap",
          url: "https://dognamegenerator.online/sitemap",
          description:
            "A list of DogNameGen name-generator tools and dog-naming guides.",
        })}
      />
      <div className="content-width sitemap-page">
        <Breadcrumbs
          items={[{ name: "Home", url: "/" }, { name: "HTML Sitemap" }]}
        />
        <h1>HTML Sitemap</h1>
        <p className="sitemap-intro">
          Browse the home page, five name-generator tools, and dog-naming
          articles. Each link opens its matching guide or tool.
        </p>
        <h2>Available name generators</h2>
        <ul className="sitemap-tool-list">
          {TOOL_ROUTES.map((tool) => (
            <li key={tool.href}>
              <Link href={tool.href}>{tool.label}</Link>
            </li>
          ))}
        </ul>
        <h2>Dog-naming articles</h2>
        <ul className="sitemap-tool-list">
          <li>
            <Link href="/blog">Blog index</Link>
          </li>
          {blogPosts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </li>
          ))}
        </ul>
        <h2>Machine-readable site files</h2>
        <p>
          <a href="/sitemap.xml">XML sitemap</a>
          {" · "}
          <a href="/llms.txt">llms.txt</a>
        </p>
        <section aria-labelledby="sitemap-faq-title">
          <h2 id="sitemap-faq-title">Sitemap questions</h2>
          <FaqAccordion items={sitemapFaqs} />
        </section>
      </div>
    </>
  );
}
