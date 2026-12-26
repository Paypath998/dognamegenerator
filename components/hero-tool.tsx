"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  DOG_SIZES,
  NAME_STYLES,
  PERSONALITIES,
  type DogName,
} from "@/lib/name-database";
import {
  generateNameBatch,
  RESULTS_PER_GENERATION,
  type GeneratorFilters,
  type QuickFilter,
} from "@/lib/name-generator";
import {
  copyFavoriteList,
  getFavoritesSnapshot,
  getServerFavoritesSnapshot,
  removeFavorite,
  saveFavorite,
  shareFavoriteList,
  subscribeToFavorites,
} from "@/lib/favorites";
import { playHappyDogSound } from "@/lib/happy-dog-sound";
import { getDifferentDogPhoto, toolDogPhotos } from "@/lib/dog-photos";
import {
  getServerSoundEnabledSnapshot,
  getSoundEnabledSnapshot,
  saveSoundPreference,
  subscribeToSoundPreference,
} from "@/lib/sound-preference";
import type { DogPhoto } from "@/lib/dog-photos";
import { RotatingDogCards } from "@/components/rotating-dog-cards";
import { FavoritesDog } from "@/components/favorites-dog";

const quickFilters: Array<{
  icon: string;
  label: string;
  value: QuickFilter;
}> = [
  { icon: "♂", label: "Male", value: "male" },
  { icon: "♀", label: "Female", value: "female" },
  { icon: "🐾", label: "Puppy", value: "puppy" },
  { icon: "✦", label: "Any", value: "any" },
];

const quickFilterValues: QuickFilter[] = ["male", "female", "puppy", "any"];
const resultIcons = ["✿", "🐶", "🐾", "♥", "✦", "❋"];
const resultTones = ["orange", "pink", "blue", "purple", "brown", "teal"];

type HeroToolProps = {
  heading?: string;
  description?: string;
  initialFilters?: GeneratorFilters;
  pageKey?: string;
};

function errorMessage(error: unknown, fallback: string): string {
  return error instanceof Error ? error.message : fallback;
}

function isChoice<T extends string>(
  value: string,
  choices: readonly T[],
): value is T {
  return choices.some((choice) => choice === value);
}

function titleCase(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

type NameResultCardProps = {
  name: DogName;
  favorite: boolean;
  onFavorite: () => void;
  onCopy: () => void;
  index: number;
};

function NameResultCard({
  name,
  favorite,
  onFavorite,
  onCopy,
  index,
}: NameResultCardProps) {
  const genderLabel = name.gender === "unisex" ? "Unisex" : titleCase(name.gender);
  return (
    <article
      className="name-result-card"
      data-tone={resultTones[index % resultTones.length]}
      data-gender={name.gender}
      data-name={name.name}
      data-personality={name.personality.join(",")}
      data-size={name.size}
      data-stage={name.stage}
      data-style={name.style.join(",")}
      data-testid="result-card"
    >
      <div className="result-card-topline">
        <span className="result-card-label">Name idea {index + 1}</span>
        <div className="result-card-actions">
          <button
            aria-label={`${favorite ? "Remove" : "Save"} ${name.name} ${favorite ? "from" : "to"} favorites`}
            aria-pressed={favorite}
            className="icon-action"
            onClick={onFavorite}
            type="button"
          >
            <span aria-hidden="true">{favorite ? "♥" : "♡"}</span>
          </button>
          <button
            aria-label={`Copy ${name.name}`}
            className="icon-action"
            onClick={onCopy}
            type="button"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <rect height="13" rx="2" width="11" x="9" y="8" />
              <path d="M15 5H6a2 2 0 0 0-2 2v10" />
            </svg>
          </button>
        </div>
      </div>
      <h3 className="result-name">
        <span aria-hidden="true" className="result-name-icon">
          {resultIcons[index % resultIcons.length]}
        </span>
        {name.name}
      </h3>
      <p className="result-meaning">{name.meaning}</p>
      <p className="result-personality">
        {titleCase(name.stage)} · {titleCase(name.size)} size
      </p>
      <div className="result-tags">
        <span>{titleCase(name.personality[0])}</span>
        <span>{titleCase(name.style[0])}</span>
        <span>{genderLabel} style</span>
      </div>
    </article>
  );
}

function getPhotoCategory(filter?: QuickFilter) {
  return filter === "male" || filter === "female" || filter === "puppy"
    ? filter
    : "any";
}

export function HeroTool({
  heading = "Dog Name Generator",
  description = "The Dog Name Generator is a free tool that helps you find a name for your dog using filters for gender, puppy stage, size, personality, and style.",
  initialFilters,
  pageKey = "home",
}: HeroToolProps) {
  const [filters, setFilters] = useState<GeneratorFilters>(() => ({
    quickFilter: initialFilters?.quickFilter ?? "any",
    gender: initialFilters?.gender,
    stage: initialFilters?.stage,
    size: initialFilters?.size ?? "any",
    personality: initialFilters?.personality ?? "any",
    style: initialFilters?.style ?? "any",
  }));
  const titleId = `${pageKey}-title`;
  const [results, setResults] = useState<DogName[]>([]);
  const [photoCycle, setPhotoCycle] = useState(0);
  const [dogPhoto, setDogPhoto] = useState<DogPhoto>(
    () => toolDogPhotos[getPhotoCategory(initialFilters?.quickFilter)][0],
  );
  const [notice, setNotice] = useState("");
  const resultsRef = useRef<HTMLDivElement>(null);
  const favorites = useSyncExternalStore(
    subscribeToFavorites,
    getFavoritesSnapshot,
    getServerFavoritesSnapshot,
  );
  const soundEnabled = useSyncExternalStore(
    subscribeToSoundPreference,
    getSoundEnabledSnapshot,
    getServerSoundEnabledSnapshot,
  );
  const previousFilterKey = useRef("");
  const previouslyGenerated = useRef<string[]>([]);
  const photoCategory = getPhotoCategory(filters.quickFilter);

  useEffect(() => {
    if (results.length === 0) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const frame = window.requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [results]);

  function rotatePhoto(category: keyof typeof toolDogPhotos) {
    const nextPhoto = getDifferentDogPhoto(
      toolDogPhotos[category],
      dogPhoto.src,
    );
    setDogPhoto(nextPhoto);
    setPhotoCycle((cycle) => cycle + 1);
  }

  function updateFilter<Key extends keyof GeneratorFilters>(
    key: Key,
    value: GeneratorFilters[Key],
  ) {
    setFilters((current) => ({ ...current, [key]: value }));
    if (key === "quickFilter" && typeof value === "string" && isChoice(value, quickFilterValues)) {
      rotatePhoto(getPhotoCategory(value));
    }
    setResults([]);
    previousFilterKey.current = "";
    previouslyGenerated.current = [];
    setNotice("");
  }

  async function generateNames() {
    setNotice("");
    const filterKey = JSON.stringify(filters);
    if (previousFilterKey.current !== filterKey) {
      previouslyGenerated.current = [];
      previousFilterKey.current = filterKey;
    }

    const batch = generateNameBatch(filters, previouslyGenerated.current);
    if (batch.length !== RESULTS_PER_GENERATION) {
      setNotice(
        `This filter combination returned ${batch.length} names instead of ${RESULTS_PER_GENERATION}.`,
      );
      return;
    }

    previouslyGenerated.current = Array.from(
      new Set([
        ...previouslyGenerated.current,
        ...batch.map((name) => name.name),
      ]),
    );
    setResults(batch);
    rotatePhoto(photoCategory);

    if (soundEnabled) {
      try {
        await playHappyDogSound();
      } catch (error) {
        setNotice(errorMessage(error, "The dog sound could not be played."));
      }
    }
  }

  function toggleSound() {
    const nextEnabled = !soundEnabled;
    try {
      saveSoundPreference(nextEnabled);
      setNotice("");
    } catch (error) {
      setNotice(errorMessage(error, "Unable to save the sound preference."));
    }
  }

  function toggleFavorite(name: string) {
    const isSaved = favorites.some((favorite) => favorite === name);
    try {
      if (isSaved) {
        removeFavorite(name);
      } else {
        saveFavorite(name);
      }
      setNotice(isSaved ? `${name} removed from favorites.` : `${name} saved.`);
    } catch (error) {
      setNotice(errorMessage(error, "Unable to update favorites."));
    }
  }

  async function copyName(name: string) {
    try {
      if (!navigator.clipboard) {
        throw new Error("Clipboard access is not available in this browser.");
      }
      await navigator.clipboard.writeText(name);
      setNotice(`${name} copied.`);
    } catch (error) {
      setNotice(errorMessage(error, `Unable to copy ${name}.`));
    }
  }

  async function copyFavorites() {
    try {
      await copyFavoriteList(favorites);
      setNotice("Favorite names copied.");
    } catch (error) {
      setNotice(errorMessage(error, "Unable to copy favorites."));
    }
  }

  async function shareFavorites() {
    try {
      await shareFavoriteList(favorites);
      setNotice("Favorite names shared.");
    } catch (error) {
      setNotice(errorMessage(error, "Unable to share favorites."));
    }
  }

  return (
    <>
      <section aria-labelledby={titleId} className="home-tool-hero">
        <div aria-hidden="true" className="hero-pattern" />
        <div className="content-width home-tool-content">
          <div className="hero-tool-grid">
            <div className="generator-device">
              <div className="hero-tool-copy">
                <p className="hero-eyebrow">DOG NAME GENERATOR</p>
                <h1 id={titleId}>{heading}</h1>
                <p className="hero-tool-description">{description}</p>
                {heading === "Dog Name Generator" ? (
                  <p className="hero-tool-description">
                    <strong>Quick answer:</strong> choose a starting point
                    below, generate names, save your favorites, and try them
                    aloud before deciding. No sign-up is needed.
                  </p>
                ) : (
                  <p className="hero-tool-description">
                    Start from the main <a href="/">Dog Name Generator</a> to
                    compare every name style in one place.
                  </p>
                )}
                <fieldset className="quick-filter-fieldset">
                  <legend>Choose a starting point</legend>
                  <div className="quick-filter-list">
                    {quickFilters.map((filter) => (
                      <button
                        aria-pressed={filters.quickFilter === filter.value}
                        className="quick-filter-button"
                        key={filter.value}
                        onClick={() => updateFilter("quickFilter", filter.value)}
                        type="button"
                      >
                        <span aria-hidden="true">{filter.icon}</span>
                        {filter.label}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <details className="advanced-filters">
                  <summary>Advanced filters</summary>
                  <div className="advanced-filter-grid">
                    <label>
                      <span>Size</span>
                      <select
                        onChange={(event) => {
                          const value = event.currentTarget.value;
                          if (value === "any" || isChoice(value, DOG_SIZES)) {
                            updateFilter("size", value);
                          }
                        }}
                        value={filters.size ?? "any"}
                      >
                        <option value="any">Any size</option>
                        {DOG_SIZES.map((size) => (
                          <option key={size} value={size}>
                            {titleCase(size)}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      <span>Personality</span>
                      <select
                        onChange={(event) => {
                          const value = event.currentTarget.value;
                          if (
                            value === "any" ||
                            isChoice(value, PERSONALITIES)
                          ) {
                            updateFilter("personality", value);
                          }
                        }}
                        value={filters.personality ?? "any"}
                      >
                        <option value="any">Any personality</option>
                        {PERSONALITIES.map((personality) => (
                          <option key={personality} value={personality}>
                            {titleCase(personality)}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      <span>Style</span>
                      <select
                        onChange={(event) => {
                          const value = event.currentTarget.value;
                          if (value === "any" || isChoice(value, NAME_STYLES)) {
                            updateFilter("style", value);
                          }
                        }}
                        value={filters.style ?? "any"}
                      >
                        <option value="any">Any style</option>
                        {NAME_STYLES.map((style) => (
                          <option key={style} value={style}>
                            {titleCase(style)}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </details>
                <div className="hero-tool-actions">
                  <button
                    className="generate-button"
                    onClick={generateNames}
                    type="button"
                  >
                    Generate Names
                  </button>
                  <button
                    aria-label={soundEnabled ? "Mute sound" : "Unmute sound"}
                    aria-pressed={soundEnabled}
                    className="sound-toggle"
                    onClick={toggleSound}
                    type="button"
                  >
                    <span aria-hidden="true">{soundEnabled ? "♫" : "♪"}</span>
                    {soundEnabled ? "Sound on" : "Sound off"}
                  </button>
                </div>
              </div>
              {results.length > 0 && (
                <div
                  aria-labelledby="generated-names-title"
                  className="generator-results"
                  ref={resultsRef}
                >
                  <div className="generated-heading">
                    <div>
                      <h2 id="generated-names-title">Generated name ideas</h2>
                      <p>Save a favorite or copy a name to keep exploring.</p>
                    </div>
                    <button
                      className="secondary-action regenerate-button"
                      onClick={generateNames}
                      type="button"
                    >
                      Regenerate 6
                    </button>
                  </div>
                  <div aria-live="polite" className="name-results-grid">
                    {results.map((name, index) => (
                      <NameResultCard
                        favorite={favorites.includes(name.name)}
                        index={index}
                        key={name.name}
                        name={name}
                        onCopy={() => void copyName(name.name)}
                        onFavorite={() => toggleFavorite(name.name)}
                      />
                    ))}
                  </div>
                </div>
              )}
              <p aria-live="polite" className="tool-notice" role="status">
                {notice}
              </p>
            </div>
            <aside aria-label="Featured dog photo" className="hero-dog-wrap">
              <div
                className="showroom-photo"
                key={`${dogPhoto.src}-${photoCycle}`}
              >
                <Image
                  alt={dogPhoto.alt}
                  className="showroom-dog-photo"
                  height={1200}
                  priority
                  sizes="(max-width: 700px) 100vw, 42vw"
                  src={dogPhoto.src}
                  width={960}
                />
              </div>
              <p className="showroom-caption">
                A new companion for every naming idea
              </p>
            </aside>
          </div>
          <RotatingDogCards />
        </div>
      </section>

      <section className="content-width generated-names-section">
        <section aria-labelledby="favorites-title" className="favorites-panel">
          <div className="favorites-heading">
            <div className="favorites-copy">
              <h2 id="favorites-title">
                {favorites.length > 0 ? "Saved favorites" : "Your favorites"}
              </h2>
              <p>
                {favorites.length > 0
                  ? "Your saved names stay in this browser."
                  : "Save a name with its heart button and it will appear here."}
              </p>
            </div>
            <p className="favorites-guidance">
              Say your finalists aloud in greetings, walks, and daily routines
              to compare how each one feels.
            </p>
            {favorites.length > 0 && (
              <div className="favorite-list-actions">
                <button
                  className="secondary-action"
                  onClick={copyFavorites}
                  type="button"
                >
                  Copy list
                </button>
                <button
                  className="secondary-action"
                  onClick={shareFavorites}
                  type="button"
                >
                  Share list
                </button>
              </div>
            )}
            <FavoritesDog />
          </div>
          {favorites.length > 0 && (
            <ul className="favorite-name-list">
              {favorites.map((name) => (
                <li key={name}>
                  <span>{name}</span>
                  <button
                    aria-label={`Remove ${name} from favorites`}
                    className="icon-action"
                    onClick={() => toggleFavorite(name)}
                    type="button"
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </section>
    </>
  );
}
