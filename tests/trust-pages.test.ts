import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { trustPages, trustPageRoutes } from "@/data/trust-pages";

const knownRoutes = new Set([
  "/",
  "/blog",
  "/blog/how-to-choose-the-perfect-name-for-your-dog",
  "/blog/how-to-name-a-puppy-a-step-by-step-guide",
  "/blog/dog-naming-mistakes-to-avoid",
  "/puppy-name-generator",
  "/pet-name-generator",
  "/male-dog-name-generator",
  "/female-dog-name-generator",
  "/random-dog-name-generator",
  ...trustPageRoutes.map((page) => page.href),
]);

test("the six trust pages have unique, guide-sized metadata and clear content", () => {
  assert.deepEqual(
    trustPageRoutes.map((page) => page.href),
    [
      "/about",
      "/contact",
      "/privacy-policy",
      "/terms",
      "/write-for-us",
      "/disclaimer",
    ],
  );
  assert.equal(new Set(trustPages.map((page) => page.metadataTitle)).size, 6);
  assert.equal(new Set(trustPages.map((page) => page.description)).size, 6);

  for (const page of trustPages) {
    assert.ok(page.metadataTitle.length <= 60, page.metadataTitle);
    assert.ok(
      page.description.length >= 140 && page.description.length <= 160,
      `${page.heading} description has ${page.description.length} characters`,
    );
    assert.ok(page.intro.trim().length > 0, page.heading);
    assert.ok(page.sections.length >= 2, page.heading);
    assert.ok(
      page.relatedLinks.some((link) => link.href === "/"),
      `${page.heading} does not link to the home tool`,
    );
    assert.ok(
      page.relatedLinks.some((link) => link.href !== `/${page.slug}`),
      `${page.heading} has no contextual links`,
    );

    for (const link of [
      ...page.relatedLinks,
      ...page.sections.flatMap((section) => section.links ?? []),
    ]) {
      if (link.href.startsWith("/")) {
        assert.ok(knownRoutes.has(link.href), `${page.heading}: ${link.href}`);
      }
    }
  }
});

test("only About and Write For Us use relevant FAQ accordions", () => {
  assert.ok(trustPages[0].faqs && trustPages[0].faqs.length > 0);
  assert.ok(trustPages[4].faqs && trustPages[4].faqs.length > 0);
  assert.ok(
    trustPages.every(
      (page, index) => index === 0 || index === 4 || !page.faqs,
    ),
  );
});

test("privacy copy reflects current browser storage and uninstalled analytics", () => {
  const privacyText = trustPages[2].sections
    .flatMap((section) => [section.heading, ...section.paragraphs])
    .join(" ")
    .toLowerCase();

  assert.match(privacyText, /localstorage/);
  assert.match(privacyText, /favorites/);
  assert.match(privacyText, /sound/);
  assert.match(privacyText, /analytics/);
  assert.match(privacyText, /adsense/);
  assert.match(privacyText, /updated/);
});

test("all trust-page URLs are listed in llms.txt", () => {
  const llmsText = readFileSync(
    new URL("../public/llms.txt", import.meta.url),
    "utf8",
  );

  for (const page of trustPageRoutes) {
    assert.ok(
      llmsText.includes(`https://dognamegenerator.online${page.href}`),
      `llms.txt is missing ${page.href}`,
    );
  }
});
