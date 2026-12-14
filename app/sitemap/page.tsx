import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqAccordion } from "@/components/faq-accordion";
import { StructuredData } from "@/components/structured-data";
import { blogPosts } from "@/data/blog-posts";
import { trustPageRoutes } from "@/data/trust-pages";
import { TOOL_ROUTES } from "@/lib/tool-routes";
import { webPageSchema } from "@/lib/schema";
import { socialMetadata } from "@/lib/social-metadata";

const sitemapDescription =
  "Browse DogNameGen's name tools, dog-naming guides, and information pages. Open the XML sitemap or llms.txt for machine-readable site information.";

const sitemapFaqs = [
  {
    question: "Which pages are included in this sitemap?",
    answer:
      "It lists the home page, five name generators, the blog index, published dog-naming guides, and the site's information pages. The XML sitemap and llms.txt provide the current page list in machine-readable formats.",
  },
  {
    question: "Where can I find the XML sitemap?",
    answer:
      "Use the XML sitemap link on this page to open the machine-readable list of the site's current tool, blog, and information pages.",
  },
];

export const metadata: Metadata = {
  title: "HTML Sitemap",
  description: sitemapDescription,
  alternates: {
    canonical: "/sitemap",
  },
  ...socialMetadata({
    title: "HTML Sitemap | DogNameGen",
    description: sitemapDescription,
    path: "/sitemap",
    imageKind: "trust-page",
  }),
};

export default function HtmlSitemapPage() {
  return (
    <>
      <StructuredData
        data={webPageSchema({
          name: "HTML Sitemap",
          url: "https://dognamegenerator.online/sitemap",
          description:
            "A list of DogNameGen name-generator tools, dog-naming guides, and information pages.",
        })}
      />
      <div className="content-width sitemap-page">
        <Breadcrumbs
          items={[{ name: "Home", url: "/" }, { name: "HTML Sitemap" }]}
        />
        <h1>HTML Sitemap</h1>
        <p className="sitemap-intro">
          Browse the home page, five name-generator tools, dog-naming
          articles, and site information pages. Each link opens its matching
          guide, tool, or information page.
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
        <h2>Information pages</h2>
        <ul className="sitemap-tool-list">
          {trustPageRoutes.map((page) => (
            <li key={page.href}>
              <Link href={page.href}>{page.label}</Link>
            </li>
          ))}
        </ul>
        <h2>Machine-readable site files</h2>
        <p>
          <Link href="/sitemap">HTML Sitemap</Link>
          {" · "}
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
