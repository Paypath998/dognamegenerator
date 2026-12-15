import type { Metadata } from "next";
import Link from "next/link";
import { FaqAccordion } from "@/components/faq-accordion";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { HeroTool } from "@/components/hero-tool";
import { HomepageGuide } from "@/components/homepage-guide";
import { StructuredData } from "@/components/structured-data";
import { blogPosts } from "@/data/blog-posts";
import { webApplicationSchema } from "@/lib/schema";
import { TOOL_ROUTES } from "@/lib/tool-routes";
import { socialMetadata } from "@/lib/social-metadata";

const homepageDescription =
  "Browse dog-name ideas with practical filters and original naming guidance. Save favorites in your browser and choose a name that feels right for your companion.";

export const homepageFaqs = [
  {
    question: "How do I use the dog-name tool?",
    answer:
      "Choose Male, Female, Puppy, or Any, then generate a group of names. Read the short descriptions, compare the tags, and save options you want to revisit. Try your favorites aloud in greetings and ordinary routines before deciding; the filters organize the list but do not choose a name for your household.",
  },
  {
    question: "What makes a dog name easy to say?",
    answer:
      "There is no single length that fits every dog. Choose a name you can pronounce naturally and distinguish from other household words. Try it in a greeting, a calm attention call, and a public introduction. A longer formal name can work with a consistent everyday nickname if that feels right to you.",
  },
  {
    question: "Can I rename an adopted dog?",
    answer:
      "You can keep an adopted dog’s current name, adapt it, or introduce a new one. If you change it, choose one form, tell caregivers, and use it warmly in calm moments. Give the dog time to associate the new sound with attention; avoid treating each missed response as a problem.",
  },
  {
    question: "How can I help a puppy learn its name?",
    answer:
      "Say the name once in a calm, friendly moment and reward attention with praise, play, or another suitable positive experience. Keep practice brief and choose a quieter setting if the puppy is distracted. Learning varies, so give the puppy time rather than repeating the name urgently.",
  },
  {
    question: "What names should I avoid?",
    answer:
      "Test finalists beside household cues and other pet names, and say them in the situations where you will use them. A close sound or awkward spelling may be inconvenient, though personal preference matters. Choose a name that feels comfortable to say and that regular caregivers can pronounce consistently.",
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
      <HomepageGuide />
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
