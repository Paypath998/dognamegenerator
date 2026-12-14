import assert from "node:assert/strict";
import test from "node:test";
import robots from "../app/robots";
import sitemap from "../app/sitemap";
import { socialMetadata, SITE_URL, type SocialImageKind } from "@/lib/social-metadata";

const imageKinds: SocialImageKind[] = [
  "home",
  "tool",
  "blog-index",
  "blog-post",
  "trust-page",
];

test("the XML sitemap contains unique canonical non-www routes", () => {
  const entries = sitemap();
  const urls = entries.map((entry) => new URL(entry.url));

  assert.equal(entries.length, 34);
  assert.equal(new Set(entries.map((entry) => entry.url)).size, entries.length);
  assert.ok(
    urls.every(
      (url) =>
        url.origin === SITE_URL &&
        (url.pathname === "/" || !url.pathname.endsWith("/")),
    ),
  );
});

test("robots permits public crawling and points to the canonical sitemap", () => {
  const config = robots();

  assert.deepEqual(config.rules, { userAgent: "*", allow: "/" });
  assert.equal(config.sitemap, `${SITE_URL}/sitemap.xml`);
});

test("each social image type uses an absolute 1200-by-630 image URL", () => {
  for (const imageKind of imageKinds) {
    const metadata = socialMetadata({
      title: "DogNameGen",
      description: "Explore dog-name ideas and practical naming guidance.",
      path: "/",
      imageKind,
    });
    const serialized = JSON.stringify(metadata);

    assert.ok(serialized.includes(`${SITE_URL}/og/${imageKind}`));
    assert.ok(serialized.includes('"width":1200'));
    assert.ok(serialized.includes('"height":630'));
    assert.ok(serialized.includes('"card":"summary_large_image"'));
  }
});
