import type { Metadata } from "next";
import { FaqAccordion } from "@/components/faq-accordion";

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
      <section aria-labelledby="home-title" className="home-hero">
        <div aria-hidden="true" className="hero-pattern" />
        <div className="content-width">
          <div className="hero-copy">
            <p className="hero-eyebrow">DogNameGen</p>
            <h1 id="home-title">Dog Name Generator</h1>
            <p>A starting point for choosing a name for your dog.</p>
          </div>
        </div>
      </section>
      <section
        aria-labelledby="homepage-faq-title"
        className="content-width page-content"
      >
        <h2 id="homepage-faq-title">Dog naming questions</h2>
        <FaqAccordion items={homepageFaqs} />
      </section>
    </>
  );
}
