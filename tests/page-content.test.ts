import assert from "node:assert/strict";
import test from "node:test";
import { homepageFaqs } from "@/app/page";
import { homepageGuideSections } from "@/data/homepage-guide";
import { toolPages, getToolExamples, getCompanionExamples } from "@/data/tool-pages";
import { getToolDepthSections } from "@/data/tool-depth";
import { TOOL_ROUTES } from "@/lib/tool-routes";

function wordCount(parts: string[]): number {
  return parts.join(" ").split(/\s+/).filter(Boolean).length;
}

function homepageBelowToolWords(): number {
  return wordCount([
    "Home",
    ...homepageGuideSections.flatMap((section) => [
      section.heading,
      section.subheading,
      ...section.paragraphs,
    ]),
    "Explore more name generators",
    ...TOOL_ROUTES.map((tool) => tool.label),
    "Dog naming guides",
    "Browse all dog naming guides",
    "Dog naming questions",
    ...homepageFaqs.flatMap((faq) => [faq.question, faq.answer]),
  ]);
}

function toolBelowHeroWords(page: (typeof toolPages)[number]): number {
  const examples = getToolExamples(page);
  const companionExamples = page.companionIdeas ? getCompanionExamples() : [];
  return wordCount([
    "Home",
    page.heading,
    page.overviewHeading,
    ...page.overview,
    page.updatedLabel,
    "Benefits of a focused name search",
    ...page.benefits.flatMap((item) => [item.title, item.description]),
    `How to use the ${page.heading.toLowerCase()}`,
    page.howToIntro,
    ...page.steps.flatMap((step) => [step.name, step.text]),
    "A practical naming method",
    ...page.method,
    page.examplesHeading,
    page.examplesIntro,
    ...examples.flatMap((example) => [example.name, example.meaning]),
    ...getToolDepthSections(page.key).flatMap((section) => [
      section.heading,
      section.subheading,
      ...section.paragraphs,
    ]),
    "How the filters fit your search",
    ...page.accuracy,
    "Details and name relationships",
    ...page.relationships,
    page.companionIdeas ?? "",
    ...companionExamples.flatMap((example) => [example.name, example.meaning]),
    "Ways to use the suggestions",
    ...page.useCases.flatMap((item) => [item.title, item.description]),
    "More dog and pet name tools",
    "Each generator starts from a different naming angle. Choose another page when a different filter or style would help.",
    ...TOOL_ROUTES.filter((tool) => tool.href !== page.href).map(
      (tool) => tool.label,
    ),
    "Frequently asked questions",
    ...page.faqs.flatMap((faq) => [faq.question, faq.answer]),
    "Security and privacy",
    ...page.privacy,
    "Get in touch",
    page.contact,
    "supportwebmaster899@gmail.com",
    "Write for Us",
  ]);
}

test("the homepage and all five tool pages have 2,000+ words below the generator", () => {
  const counts = [
    { page: "Home", words: homepageBelowToolWords() },
    ...toolPages.map((page) => ({
      page: page.heading,
      words: toolBelowHeroWords(page),
    })),
  ];

  console.info("Visible below-generator word counts:", counts);
  assert.ok(
    counts.every(({ words }) => words >= 2000),
    counts
      .filter(({ words }) => words < 2000)
      .map(({ page, words }) => `${page}: ${words} words`)
      .join("\n"),
  );
});
