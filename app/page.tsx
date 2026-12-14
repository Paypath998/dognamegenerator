import type { Metadata } from "next";
import Link from "next/link";
import { FaqAccordion } from "@/components/faq-accordion";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { HeroTool } from "@/components/hero-tool";
import { StructuredData } from "@/components/structured-data";
import { blogPosts } from "@/data/blog-posts";
import { webApplicationSchema } from "@/lib/schema";
import { TOOL_ROUTES } from "@/lib/tool-routes";
import { socialMetadata } from "@/lib/social-metadata";

const homepageDescription =
  "Browse dog-name ideas with practical filters and original naming guidance. Save favorites in your browser and choose a name that feels right for your companion.";

const homepageFaqs = [
  {
    question: "How do I use the dog-name tool?",
    answer:
      "Choose a filter, generate ideas, and compare the short details. Save names you want to revisit, then try your favorites aloud in everyday situations.",
  },
  {
    question: "What makes a dog name easy to say?",
    answer:
      "There is no single length that fits every dog. Choose a name you can say clearly and comfortably, then try it in the situations where you will use it.",
  },
  {
    question: "Can I rename an adopted dog?",
    answer:
      "You can introduce a different name gradually and pair it with positive attention. Give the dog time to associate the new sound with good experiences.",
  },
  {
    question: "How can I help a puppy learn its name?",
    answer:
      "Use the name consistently in calm moments and reward attention. Give your puppy time to build the association; learning varies between dogs.",
  },
  {
    question: "What names should I avoid?",
    answer:
      "Consider avoiding options that sound like household commands or feel uncomfortable to call in public. Say any finalist aloud before deciding.",
  },
];

export const metadata: Metadata = {
  description: homepageDescription,
  alternates: {
    canonical: "/",
  },
  ...socialMetadata({
    title: "Dog Name Generator | DogNameGen",
    description: homepageDescription,
    path: "/",
    imageKind: "home",
  }),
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
