import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import {
  aboutDogPhoto,
  blogFeaturedPhotos,
  blogSupplementalPhotos,
  footerDogPhotos,
  getDifferentDogPhoto,
  inspirationDogPhotos,
  toolDogPhotos,
  type DogPhoto,
} from "@/lib/dog-photos";
import { blogPosts } from "@/data/blog-posts";

const referencedPhotos: DogPhoto[] = [
  ...Object.values(toolDogPhotos).flat(),
  ...Object.values(blogFeaturedPhotos),
  ...Object.values(blogSupplementalPhotos).flat(),
  aboutDogPhoto,
  ...footerDogPhotos,
  ...inspirationDogPhotos,
];

test("the real-dog photo pool is locally available, credited, and 40-50 photos", () => {
  const uniquePhotos = Array.from(
    new Map(referencedPhotos.map((item) => [item.src, item])).values(),
  );
  const assetDirectory = join(process.cwd(), "public", "images", "real-dogs");
  const photoFiles = readdirSync(assetDirectory).filter((file) =>
    file.endsWith(".jpg"),
  );
  const credits = readFileSync(join(process.cwd(), "CREDITS.md"), "utf8");

  assert.ok(uniquePhotos.length >= 40 && uniquePhotos.length <= 50);
  assert.equal(photoFiles.length, uniquePhotos.length);
  assert.equal(
    (credits.match(/^\| `public\/images\/real-dogs\//gm) ?? []).length,
    uniquePhotos.length,
  );
  assert.ok(
    uniquePhotos.every(
      (item) =>
        item.alt.trim().length > 0 &&
        existsSync(join(process.cwd(), "public", item.src.slice(1))),
    ),
  );
  assert.deepEqual(
    Object.keys(blogFeaturedPhotos).sort(),
    blogPosts.map((post) => post.slug).sort(),
  );
  assert.deepEqual(
    Object.keys(blogSupplementalPhotos).sort(),
    blogPosts.map((post) => post.slug).sort(),
  );
  assert.equal(footerDogPhotos.length, 2);
});

test("photo selection always changes when alternatives exist", () => {
  const options = [
    { src: "/one.jpg", alt: "First dog" },
    { src: "/two.jpg", alt: "Second dog" },
    { src: "/three.jpg", alt: "Third dog" },
  ];

  for (let attempt = 0; attempt < 20; attempt += 1) {
    assert.notEqual(getDifferentDogPhoto(options, "/one.jpg").src, "/one.jpg");
  }
  assert.throws(() => getDifferentDogPhoto([], "/one.jpg"), /empty collection/);
});
