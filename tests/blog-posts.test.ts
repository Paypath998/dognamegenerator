import assert from "node:assert/strict";
import test from "node:test";
import {
  blogIndexFaqs,
  blogPosts,
  getRelatedBlogPosts,
} from "@/data/blog-posts";
import {
  getBlogPostFaqs,
  getBlogPostSections,
} from "@/data/blog-depth";
import {
  blogFeaturedPhotos,
  blogSupplementalPhotos,
} from "@/lib/dog-photos";
import { TOOL_ROUTES } from "@/lib/tool-routes";

const expectedTitles = [
  "How to Choose the Perfect Name for Your Dog",
  "How to Name a Puppy: A Step-by-Step Guide",
  "Best Names for Small Dogs",
  "Best Names for Large Dogs",
  "Cute Dog Names and How to Pick One",
  "Funny Dog Names That Still Work at the Park",
  "Unique Dog Names Nobody Else Is Using",
  "Classic Dog Names That Never Go Out of Style",
  "Food-Inspired Dog Names",
  "Girl Dog Names: Sweet, Strong and Stylish Ideas",
  "Boy Dog Names: Strong, Friendly and Fun Ideas",
  "Puppy Names for Your First Week Together",
  "How Long Should a Dog Name Be?",
  "Dog Names That Are Easy to Call and Train With",
  "Names for Calm Dogs",
  "Names for Playful and Energetic Dogs",
  "Names for Brave and Confident Dogs",
  "Names for Smart Dogs",
  "Should You Rename an Adopted Dog?",
  "Dog Naming Mistakes to Avoid",
];

const previousWordCounts: Record<string, number> = {
  "how-to-choose-the-perfect-name-for-your-dog": 2325,
  "how-to-name-a-puppy-a-step-by-step-guide": 2232,
  "best-names-for-small-dogs": 2152,
  "best-names-for-large-dogs": 2078,
  "cute-dog-names-and-how-to-pick-one": 2075,
  "funny-dog-names-that-still-work-at-the-park": 2056,
  "unique-dog-names-nobody-else-is-using": 2036,
  "classic-dog-names-that-never-go-out-of-style": 2145,
  "food-inspired-dog-names": 2124,
  "girl-dog-names-sweet-strong-and-stylish-ideas": 2109,
  "boy-dog-names-strong-friendly-and-fun-ideas": 2107,
  "puppy-names-for-your-first-week-together": 2010,
  "how-long-should-a-dog-name-be": 2103,
  "dog-names-that-are-easy-to-call-and-train-with": 2091,
  "names-for-calm-dogs": 2020,
  "names-for-playful-and-energetic-dogs": 2070,
  "names-for-brave-and-confident-dogs": 2010,
  "names-for-smart-dogs": 2010,
  "should-you-rename-an-adopted-dog": 2057,
  "dog-naming-mistakes-to-avoid": 2017,
};

function visibleWordCount(postIndex: number): number {
  const post = blogPosts[postIndex];
  const related = getRelatedBlogPosts(post);
  const visibleText = [
    "Dog naming guide",
    post.title,
    post.summary,
    "December 14, 2026",
    post.title,
    "Explore related name tools",
    post.toolsIntro,
    ...post.toolLinks.flatMap((tool) => [tool.label, tool.reason]),
    ...getBlogPostSections(post).flatMap((section) => [
      section.heading,
      section.subheading ?? "",
      ...section.paragraphs,
    ]),
    "Related reading",
    ...related.flatMap((item) => [item.title, item.excerpt]),
    "Frequently asked questions",
    ...getBlogPostFaqs(post).flatMap((faq) => [faq.question, faq.answer]),
    "About the author",
    "Tahir Faheem writes practical dog-naming guidance for DogNameGen. He focuses on clear, original advice that helps owners make a thoughtful choice for their companion.",
    "Contact supportwebmaster899@gmail.com or use WhatsApp for development or marketing.",
    "Ready to make a shortlist?",
    "Use the dog name tool to explore ideas, then compare your favorites against the advice in this guide.",
    "Explore dog names",
  ].join(" ");

  return visibleText.split(/\s+/).filter(Boolean).length;
}

test("the blog contains the 20 requested original articles", () => {
  assert.equal(blogPosts.length, 20);
  assert.deepEqual(
    blogPosts.map((post) => post.title),
    expectedTitles,
  );
  assert.equal(new Set(blogPosts.map((post) => post.slug)).size, 20);
  assert.equal(new Set(blogPosts.map((post) => post.title)).size, 20);
});

test("each article meets content, metadata, FAQ, image, and link requirements", () => {
  const toolHrefs = new Set(TOOL_ROUTES.map((route) => route.href));
  const toolKeywords = [
    "dog name generator",
    "puppy name generator",
    "pet name generator",
    "random dog name generator",
    "male dog name generator",
    "female dog name generator",
  ];
  const homepageSpotlight = new Set(blogPosts.slice(0, 6).map((post) => post.slug));
  const descriptions = new Set<string>();
  const titles = new Set<string>();
  const issues: string[] = [];

  for (const [index, post] of blogPosts.entries()) {
    titles.add(post.title);
    descriptions.add(post.description);
    const wordCount = visibleWordCount(index);

    if (post.title.length > 60) {
      issues.push(`${post.slug} title has ${post.title.length} characters`);
    }
    if (
      toolKeywords.some((keyword) =>
        post.title.toLowerCase().includes(keyword),
      )
    ) {
      issues.push(`${post.slug} title duplicates a tool keyword`);
    }
    if (post.description.length < 140 || post.description.length > 160) {
      issues.push(
        `${post.slug} description has ${post.description.length} characters`,
      );
    }
    const minimumWords = (previousWordCounts[post.slug] ?? 0) + 200;
    if (wordCount < minimumWords) {
      issues.push(
        `${post.slug} visible content has ${wordCount} words; requires ${minimumWords}`,
      );
    }
    if (getBlogPostSections(post).length < 11) {
      issues.push(`${post.slug} has fewer than eleven content sections`);
    }
    if (getBlogPostFaqs(post).length !== 5) {
      issues.push(`${post.slug} does not have five FAQs`);
    }
    if (
      post.inContentIllustrations.length !== 2 ||
      !blogFeaturedPhotos[post.slug]?.alt.trim() ||
      blogSupplementalPhotos[post.slug]?.length !== 2 ||
      blogSupplementalPhotos[post.slug]?.some(
        (photo) =>
          !photo.src.startsWith("/images/real-dogs/") || !photo.alt.trim(),
      )
    ) {
      issues.push(`${post.slug} does not have complete real dog photos`);
    }
    if (
      post.toolLinks.length < 2 ||
      post.toolLinks[0]?.href !== "/" ||
      !post.toolLinks.some((tool) => tool.href !== "/") ||
      post.toolLinks.some((tool) => !toolHrefs.has(tool.href))
    ) {
      issues.push(`${post.slug} is missing valid tool links`);
    }
    if (
      post.relatedSlugs.length < 2 ||
      post.relatedSlugs.includes(post.slug) ||
      new Set(post.relatedSlugs).size !== post.relatedSlugs.length
    ) {
      issues.push(`${post.slug} has invalid related article links`);
    }
    for (const related of getRelatedBlogPosts(post)) {
      if (!blogPosts.some((candidate) => candidate.slug === related.slug)) {
        issues.push(`${post.slug} links to missing ${related.slug}`);
      }
    }
    const incomingArticleLinks = blogPosts.filter((candidate) =>
      candidate.relatedSlugs.includes(post.slug),
    ).length;
    const incomingPages =
      incomingArticleLinks +
      1 +
      (homepageSpotlight.has(post.slug) ? 1 : 0);
    if (incomingPages < 2) {
      issues.push(`${post.slug} is not linked from two other pages`);
    }
    if (
      getBlogPostFaqs(post).some(
        (faq) => !faq.question.trim() || !faq.answer.trim(),
      )
    ) {
      issues.push(`${post.slug} has an empty FAQ`);
    }
  }

  const articleCopy = JSON.stringify(
    blogPosts.map((post) => ({
      ...post,
      sections: getBlogPostSections(post),
      faqs: getBlogPostFaqs(post),
    })),
  ).toLowerCase();
  console.info(
    "Visible blog article word counts:",
    blogPosts.map((post, index) => ({
      page: post.title,
      words: visibleWordCount(index),
    })),
  );
  const prohibitedContent = [
    ["a", "k", "c"].join(""),
    ["ai", "powered"].join("-"),
    `${["10", "000"].join(",")}+`,
  ];
  assert.ok(
    prohibitedContent.every((term) => !articleCopy.includes(term)),
  );
  assert.equal(titles.size, 20);
  assert.equal(descriptions.size, 20);
  assert.equal(blogIndexFaqs.length, 3);
  assert.deepEqual(issues, []);
});
