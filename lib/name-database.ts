import rawDatabase from "@/data/names.v1.json";

export const NAME_DATABASE_VERSION = 1;

export const GENDERS = ["male", "female", "unisex"] as const;
export const LIFE_STAGES = ["puppy", "adult", "any"] as const;
export const DOG_SIZES = ["small", "medium", "large"] as const;
export const PERSONALITIES = ["playful", "calm", "brave", "smart"] as const;
export const NAME_STYLES = [
  "cute",
  "funny",
  "unique",
  "classic",
  "food-inspired",
] as const;

export type Gender = (typeof GENDERS)[number];
export type LifeStage = (typeof LIFE_STAGES)[number];
export type DogSize = (typeof DOG_SIZES)[number];
export type Personality = (typeof PERSONALITIES)[number];
export type NameStyle = (typeof NAME_STYLES)[number];

export type DogName = {
  name: string;
  gender: Gender;
  stage: LifeStage;
  size: DogSize;
  personality: Personality[];
  style: NameStyle[];
  meaning: string;
  popularityRank: number | null;
};

type VersionedNameDatabase = {
  version: number;
  names: DogName[];
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isMember<T extends string>(
  value: unknown,
  values: readonly T[],
): value is T {
  return typeof value === "string" && values.some((entry) => entry === value);
}

function isStringArray<T extends string>(
  value: unknown,
  values: readonly T[],
): value is T[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every((entry) => isMember(entry, values))
  );
}

function isDogName(value: unknown): value is DogName {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isString(value.name) &&
    isMember(value.gender, GENDERS) &&
    isMember(value.stage, LIFE_STAGES) &&
    isMember(value.size, DOG_SIZES) &&
    isStringArray(value.personality, PERSONALITIES) &&
    isStringArray(value.style, NAME_STYLES) &&
    isString(value.meaning) &&
    (value.popularityRank === null ||
      (typeof value.popularityRank === "number" &&
        Number.isInteger(value.popularityRank) &&
        value.popularityRank > 0))
  );
}

function isVersionedNameDatabase(
  value: unknown,
): value is VersionedNameDatabase {
  return (
    isRecord(value) &&
    value.version === NAME_DATABASE_VERSION &&
    Array.isArray(value.names) &&
    value.names.every(isDogName)
  );
}

function loadNameDatabase(value: unknown): readonly DogName[] {
  if (!isVersionedNameDatabase(value)) {
    throw new Error(
      `The local name database must use version ${NAME_DATABASE_VERSION} and valid name records.`,
    );
  }

  const seenNames = new Set<string>();
  for (const entry of value.names) {
    const key = entry.name.trim().toLocaleLowerCase("en-US");
    if (seenNames.has(key)) {
      throw new Error(`Duplicate name in local database: "${entry.name}".`);
    }
    seenNames.add(key);
  }

  return value.names;
}

export const dogNames = loadNameDatabase(rawDatabase);
