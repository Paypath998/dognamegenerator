import type { Metadata } from "next";
import Link from "next/link";
import { FaqAccordion } from "@/components/faq-accordion";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { HeroTool } from "@/components/hero-tool";
import { StructuredData } from "@/components/structured-data";
import { blogPosts } from "@/data/blog-posts";
import { webApplicationSchema } from "@/lib/schema";
import { TOOL_ROUTES } from "@/lib/tool-routes";

const homepageFaqs = [
  {
    question: "What is the most popular dog name?",
    answer:
      "Luna for females and Milo or Max for males lead recent US lists; the generator mixes popular picks with unique ones so your dog does not share a name with every dog at the park.",
  },
  {
    question: "Should a dog name be one or two syllables?",
    answer:
      "One or two syllables work best. Short, sharp sounds such as Biscuit, Milo, and Luna are easier for a dog to recognize than long names.",
  },
  {
    question: "Can I rename an adopted dog?",
    answer:
      "Yes. Use the new name with treats and praise for one to two weeks, and most dogs learn it happily.",
  },
  {
    question: "How long does a puppy take to learn its name?",
    answer:
      "With short daily sessions, most puppies respond to their name within three to seven days.",
  },
  {
    question: "What names should I avoid?",
    answer:
      "Avoid names that sound like commands, such as “Kit” and “sit” or “Bo” and “no,” and names you would be embarrassed to call in public.",
  },
];

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <StructuredData
        data={webApplicationSchema({
          name: "Dog Name Generator",
          url: "https://dognamegenerator.online/",
          description:
            "Explore dog name ideas with gender, puppy stage, size, personality, and style filters.",
        })}
      />
      <HeroTool />
      <div className="content-width homepage-breadcrumbs">
        <Breadcrumbs items={[{ name: "Home" }]} />
      </div>
      <section
        aria-labelledby="more-tools-title"
        className="content-width homepage-more-tools"
      >
        <h2 id="more-tools-title">Explore more name generators</h2>
        <ul className="homepage-tool-links">
          {TOOL_ROUTES.filter((tool) => tool.href !== "/").map((tool) => (
            <li key={tool.href}>
              <Link href={tool.href}>{tool.label}</Link>
            </li>
          ))}
        </ul>
      </section>
      <section
        aria-labelledby="homepage-blog-title"
        className="content-width homepage-more-tools"
      >
        <h2 id="homepage-blog-title">Dog naming guides</h2>
        <ul className="homepage-tool-links">
          {blogPosts.slice(0, 6).map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </li>
          ))}
        </ul>
        <p className="homepage-blog-link">
          <Link href="/blog">Browse all dog naming guides</Link>
        </p>
      </section>
      <section
        aria-labelledby="homepage-faq-title"
        className="content-width homepage-faq-section"
      >
        <h2 id="homepage-faq-title">Dog naming questions</h2>
        <FaqAccordion items={homepageFaqs} />
      </section>
    </>
  );
}
