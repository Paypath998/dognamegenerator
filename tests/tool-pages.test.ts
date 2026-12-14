import assert from "node:assert/strict";
import test from "node:test";
import {
  femaleToolPage,
  getCompanionExamples,
  getToolExamples,
  maleToolPage,
  petToolPage,
  puppyToolPage,
  randomToolPage,
  toolPages,
} from "@/data/tool-pages";
import {
  filterNames,
  generateNameBatch,
  RESULTS_PER_GENERATION,
} from "@/lib/name-generator";
import { TOOL_ROUTES } from "@/lib/tool-routes";

function visibleWordCount(pageKey: (typeof toolPages)[number]): number {
  const examples = getToolExamples(pageKey);
  const companionExamples =
    pageKey === petToolPage ? getCompanionExamples() : [];
  const visibleText = [
    pageKey.heading,
    pageKey.heroDescription,
    pageKey.updatedLabel,
    pageKey.overviewHeading,
    ...pageKey.overview,
    "Benefits of a focused name search",
    ...pageKey.benefits.flatMap((benefit) => [
      benefit.title,
      benefit.description,
    ]),
    `How to use the ${pageKey.heading.toLowerCase()}`,
    pageKey.howToIntro,
    ...pageKey.steps.flatMap((step) => [step.name, step.text]),
    "A practical naming method",
    ...pageKey.method,
    pageKey.examplesHeading,
    pageKey.examplesIntro,
    "Name Meaning Gender Life stage",
    ...examples.flatMap((example) => [example.name, example.meaning]),
    "How the filters fit your search",
    ...pageKey.accuracy,
    "Details and name relationships",
    ...pageKey.relationships,
    pageKey.companionIdeas ?? "",
    ...companionExamples.flatMap((example) => [example.name, example.meaning]),
    "Ways to use the suggestions",
    ...pageKey.useCases.flatMap((useCase) => [
      useCase.title,
      useCase.description,
    ]),
    "More dog and pet name tools",
    "Each generator starts from a different naming angle. Choose another page when a different filter or style would help.",
    "Frequently asked questions",
    ...pageKey.faqs.flatMap((faq) => [faq.question, faq.answer]),
    "Security and privacy",
    ...pageKey.privacy,
    "Get in touch",
    pageKey.contact,
    "supportwebmaster899@gmail.com",
    "Write for Us",
  ].join(" ");

  return visibleText.split(/\s+/).filter(Boolean).length;
}

test("the five tool pages meet the guide's page, metadata, and content requirements", () => {
  assert.deepEqual(
    toolPages.map((page) => page.href),
    [
      "/puppy-name-generator",
      "/pet-name-generator",
      "/random-dog-name-generator",
      "/male-dog-name-generator",
      "/female-dog-name-generator",
    ],
  );
  assert.equal(new Set(toolPages.map((page) => page.seoTitle)).size, 5);
  assert.equal(new Set(toolPages.map((page) => page.metaDescription)).size, 5);

  const issues: string[] = [];
  for (const page of toolPages) {
    if (`${page.seoTitle} | DogNameGen`.length > 60) {
      issues.push(`${page.key} title exceeds 60 characters`);
    }
    if (
      page.metaDescription.length < 140 ||
      page.metaDescription.length > 160
    ) {
      issues.push(
        `${page.key} description has ${page.metaDescription.length} characters`,
      );
    }
    if (page.faqs.length !== 6) {
      issues.push(`${page.key} page does not have six FAQ entries`);
    }
    if (getToolExamples(page).length !== 8) {
      issues.push(`${page.key} page does not have eight examples`);
    }
    const wordCount = visibleWordCount(page);
    if (wordCount < 900 || wordCount > 1400) {
      issues.push(`${page.key} content has ${wordCount} words`);
    }
  }
  assert.deepEqual(issues, []);
});

test("tool defaults match the page map and all routes are linked", () => {
  assert.equal(puppyToolPage.initialFilters.quickFilter, "puppy");
  assert.equal(petToolPage.initialFilters.quickFilter, "any");
  assert.equal(randomToolPage.initialFilters.quickFilter, "any");
  assert.equal(randomToolPage.initialFilters.style, "funny");
  assert.equal(maleToolPage.initialFilters.quickFilter, "male");
  assert.equal(femaleToolPage.initialFilters.quickFilter, "female");
  assert.deepEqual(
    TOOL_ROUTES.map((route) => route.href),
    [
      "/",
      "/puppy-name-generator",
      "/pet-name-generator",
      "/random-dog-name-generator",
      "/male-dog-name-generator",
      "/female-dog-name-generator",
    ],
  );
});

test("each tool preset generates six eligible unique names", () => {
  for (const page of toolPages) {
    const eligibleNames = new Set(
      filterNames(page.initialFilters).map((name) => name.name),
    );
    const batch = generateNameBatch(page.initialFilters);
    assert.equal(batch.length, RESULTS_PER_GENERATION, page.key);
    assert.equal(new Set(batch.map((name) => name.name)).size, 6, page.key);
    assert.ok(
      batch.every((name) => eligibleNames.has(name.name)),
      `${page.key} preset returned an ineligible name`,
    );
    if (page.key === "random") {
      assert.ok(batch.every((name) => name.style.includes("funny")));
    }
  }
});
