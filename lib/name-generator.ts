import {
  dogNames,
  type DogName,
  type DogSize,
  type LifeStage,
  type NameStyle,
  type Personality,
} from "@/lib/name-database";

export const RESULTS_PER_GENERATION = 6;

export type QuickFilter = "male" | "female" | "puppy" | "any";
export type GenderFilter = "male" | "female" | "any";

export type GeneratorFilters = {
  quickFilter?: QuickFilter;
  gender?: GenderFilter;
  stage?: LifeStage | "any";
  size?: DogSize | "any";
  personality?: Personality | "any";
  style?: NameStyle | "any";
};

function matchesGender(name: DogName, gender: GenderFilter): boolean {
  if (gender === "any") {
    return true;
  }

  return name.gender === gender || name.gender === "unisex";
}

function matchesStage(name: DogName, stage: LifeStage | "any"): boolean {
  return stage === "any" || name.stage === stage || name.stage === "any";
}

export function filterNames(
  filters: GeneratorFilters = {},
  names: readonly DogName[] = dogNames,
): DogName[] {
  const quickFilter = filters.quickFilter ?? "any";
  const gender =
    filters.gender ??
    (quickFilter === "male" || quickFilter === "female" ? quickFilter : "any");
  const stage =
    filters.stage ?? (quickFilter === "puppy" ? "puppy" : "any");
  const size = filters.size ?? "any";
  const personality = filters.personality ?? "any";
  const style = filters.style ?? "any";

  return names.filter(
    (name) =>
      matchesGender(name, gender) &&
      matchesStage(name, stage) &&
      (size === "any" || name.size === size) &&
      (personality === "any" || name.personality.includes(personality)) &&
      (style === "any" || name.style.includes(style)),
  );
}

function sampleWithoutReplacement<T>(
  candidates: readonly T[],
  count: number,
  random: () => number,
): T[] {
  const pool = [...candidates];

  for (let index = 0; index < count; index += 1) {
    const randomValue = random();
    if (!Number.isFinite(randomValue) || randomValue < 0 || randomValue >= 1) {
      throw new RangeError("The random source must return a value in [0, 1).");
    }

    const swapIndex =
      index + Math.floor(randomValue * (pool.length - index));
    [pool[index], pool[swapIndex]] = [pool[swapIndex], pool[index]];
  }

  return pool.slice(0, count);
}

export function generateNameBatch(
  filters: GeneratorFilters = {},
  previouslyGenerated: readonly string[] = [],
  random: () => number = Math.random,
  names: readonly DogName[] = dogNames,
): DogName[] {
  const matchingNames = filterNames(filters, names);
  if (matchingNames.length === 0) {
    return [];
  }

  const count = Math.min(RESULTS_PER_GENERATION, matchingNames.length);
  const previous = new Set(
    previouslyGenerated.map((name) => name.trim().toLocaleLowerCase("en-US")),
  );
  const unusedNames = matchingNames.filter(
    (name) => !previous.has(name.name.toLocaleLowerCase("en-US")),
  );
  const unusedKeys = new Set(
    unusedNames.map((name) => name.name.toLocaleLowerCase("en-US")),
  );
  const currentPool =
    unusedNames.length >= count
      ? unusedNames
      : [
          ...unusedNames,
          ...matchingNames.filter(
            (name) =>
              !unusedKeys.has(name.name.toLocaleLowerCase("en-US")),
          ),
        ];

  return sampleWithoutReplacement(currentPool, count, random);
}
