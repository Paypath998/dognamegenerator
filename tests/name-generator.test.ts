import assert from "node:assert/strict";
import test from "node:test";
import {
  dogNames,
  type DogName,
} from "@/lib/name-database";
import {
  filterNames,
  generateNameBatch,
  RESULTS_PER_GENERATION,
  type GeneratorFilters,
  type QuickFilter,
} from "@/lib/name-generator";
import {
  copyFavoriteList,
  readFavorites,
  removeFavorite,
  saveFavorite,
  shareFavoriteList,
  type StorageAdapter,
} from "@/lib/favorites";

const quickFilters: QuickFilter[] = ["male", "female", "puppy", "any"];

test("the versioned database has 600 unique, complete records", () => {
  assert.equal(dogNames.length, 600);
  assert.equal(new Set(dogNames.map((name) => name.name.toLowerCase())).size, 600);

  for (const name of dogNames) {
    assert.ok(name.meaning.trim().length > 0);
    assert.ok(name.personality.length > 0);
    assert.ok(name.style.length > 0);
    assert.equal(name.popularityRank, null);
  }
});

test("every quick filter, including Any, returns eligible names", () => {
  for (const quickFilter of quickFilters) {
    const results = filterNames({ quickFilter });
    assert.ok(results.length >= 18, `${quickFilter} returned too few names`);

    if (quickFilter === "male") {
      assert.ok(results.every((name) => name.gender !== "female"));
    } else if (quickFilter === "female") {
      assert.ok(results.every((name) => name.gender !== "male"));
    } else if (quickFilter === "puppy") {
      assert.ok(results.every((name) => name.stage !== "adult"));
    } else {
      assert.equal(results.length, dogNames.length);
    }
  }
});

test("all gender and life-stage filter combinations match their criteria", () => {
  const genders: GeneratorFilters["gender"][] = [
    "any",
    "male",
    "female",
  ];
  const stages: GeneratorFilters["stage"][] = ["any", "puppy", "adult"];

  for (const gender of genders) {
    for (const stage of stages) {
      const filters = { gender, stage };
      const result = filterNames(filters);
      const expected = dogNames.filter((name) => {
        const genderMatches =
          gender === "any" ||
          name.gender === gender ||
          name.gender === "unisex";
        const stageMatches =
          stage === "any" || name.stage === stage || name.stage === "any";
        return genderMatches && stageMatches;
      });

      assert.deepEqual(result, expected, `${gender} / ${stage}`);
      assert.ok(result.length >= 18, `${gender} / ${stage} returned too few`);
    }
  }
});

test("each advanced filter option returns matching names", () => {
  const verifyResults = (
    label: string,
    filters: GeneratorFilters,
    matches: (name: DogName) => boolean,
  ) => {
    const results = filterNames(filters);
    assert.ok(results.length >= 18, `${label} returned too few names`);
    assert.ok(results.every(matches), `${label} included a non-matching name`);
  };

  for (const size of ["small", "medium", "large"] as const) {
    verifyResults(`size=${size}`, { size }, (name) => name.size === size);
  }
  for (const personality of [
    "playful",
    "calm",
    "brave",
    "smart",
  ] as const) {
    verifyResults(`personality=${personality}`, { personality }, (name) =>
      name.personality.includes(personality),
    );
  }
  for (const style of [
    "cute",
    "funny",
    "unique",
    "classic",
    "food-inspired",
  ] as const) {
    verifyResults(`style=${style}`, { style }, (name) =>
      name.style.includes(style),
    );
  }

  assert.equal(filterNames({ size: "any" }).length, dogNames.length);
  assert.equal(filterNames({ personality: "any" }).length, dogNames.length);
  assert.equal(filterNames({ style: "any" }).length, dogNames.length);
});

test("every filter combination returns 18+ names and unique batches", () => {
  const genders: GeneratorFilters["gender"][] = ["any", "male", "female"];
  const stages: GeneratorFilters["stage"][] = ["any", "puppy", "adult"];
  const sizes: GeneratorFilters["size"][] = [
    "any",
    "small",
    "medium",
    "large",
  ];
  const personalities: GeneratorFilters["personality"][] = [
    "any",
    "playful",
    "calm",
    "brave",
    "smart",
  ];
  const styles: GeneratorFilters["style"][] = [
    "any",
    "cute",
    "funny",
    "unique",
    "classic",
    "food-inspired",
  ];

  for (const gender of genders) {
    for (const stage of stages) {
      for (const size of sizes) {
        for (const personality of personalities) {
          for (const style of styles) {
            const filters = { gender, stage, size, personality, style };
            const eligible = filterNames(filters);
            const generated = generateNameBatch(filters, [], () => 0);

            assert.ok(
              eligible.length >= 18,
              `${JSON.stringify(filters)} returned fewer than 18 names`,
            );
            assert.equal(generated.length, RESULTS_PER_GENERATION);
            assert.equal(
              new Set(generated.map((name) => name.name.toLowerCase())).size,
              generated.length,
            );
            assert.ok(generated.every((name) => eligible.includes(name)));
          }
        }
      }
    }
  }
});

test("generation avoids prior results until the pool is exhausted", () => {
  const filters: GeneratorFilters = { quickFilter: "male" };
  const poolSize = filterNames(filters).length;
  const alreadyGenerated: string[] = [];

  while (alreadyGenerated.length < poolSize) {
    const remainingBeforeBatch = poolSize - alreadyGenerated.length;
    const batch = generateNameBatch(filters, alreadyGenerated, () => 0);
    assert.equal(batch.length, RESULTS_PER_GENERATION);
    assert.equal(new Set(batch.map((name) => name.name)).size, batch.length);

    if (remainingBeforeBatch >= RESULTS_PER_GENERATION) {
      assert.ok(
        batch.every((name) => !alreadyGenerated.includes(name.name)),
      );
    }

    alreadyGenerated.push(...batch.map((name) => name.name));
  }

  assert.equal(new Set(alreadyGenerated).size, poolSize);
  const nextCycle = generateNameBatch(filters, alreadyGenerated, () => 0);
  assert.equal(nextCycle.length, RESULTS_PER_GENERATION);
  assert.equal(new Set(nextCycle.map((name) => name.name)).size, nextCycle.length);
});

class MemoryStorage implements StorageAdapter {
  private readonly values = new Map<string, string>();

  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }
}

test("favorites persist, deduplicate, remove, copy, and share", async () => {
  const storage = new MemoryStorage();
  assert.deepEqual(readFavorites(storage), []);

  const saved = saveFavorite(dogNames[0].name, storage);
  assert.deepEqual(readFavorites(storage), saved);
  assert.deepEqual(saveFavorite(dogNames[0].name, storage), saved);
  assert.deepEqual(removeFavorite(dogNames[0].name, storage), []);

  let copied = "";
  await copyFavoriteList(["Milo", "Luna"], async (text) => {
    copied = text;
  });
  assert.equal(copied, "DogNameGen favorites\nMilo\nLuna");

  let shared: { title: string; text: string } | undefined;
  await shareFavoriteList(["Milo"], async (payload) => {
    shared = payload;
  });
  assert.deepEqual(shared, {
    title: "DogNameGen favorites",
    text: "DogNameGen favorites\nMilo",
  });
});
