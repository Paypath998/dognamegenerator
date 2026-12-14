import { dogNames } from "@/lib/name-database";

const FAVORITES_STORAGE_KEY = "dognamegen:favorites:v1";
const FAVORITES_CHANGE_EVENT = "dognamegen:favorites-changed";
const EMPTY_FAVORITES: readonly string[] = [];

let favoritesSnapshot: readonly string[] = EMPTY_FAVORITES;

export type StorageAdapter = Pick<Storage, "getItem" | "setItem">;
export type ClipboardWriter = (text: string) => Promise<void>;
export type SharePayload = { title: string; text: string };
export type ShareHandler = (payload: SharePayload) => Promise<void>;

export function getFavoritesSnapshot(): readonly string[] {
  return favoritesSnapshot;
}

export function getServerFavoritesSnapshot(): readonly string[] {
  return EMPTY_FAVORITES;
}

export function subscribeToFavorites(onChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const refreshFromStorage = () => {
    favoritesSnapshot = readFavorites();
    onChange();
  };
  const onLocalChange = () => onChange();

  window.addEventListener("storage", refreshFromStorage);
  window.addEventListener(FAVORITES_CHANGE_EVENT, onLocalChange);
  favoritesSnapshot = readFavorites();

  return () => {
    window.removeEventListener("storage", refreshFromStorage);
    window.removeEventListener(FAVORITES_CHANGE_EVENT, onLocalChange);
  };
}

function publishFavorites(
  names: readonly string[],
  storage: StorageAdapter,
): void {
  if (typeof window !== "undefined" && storage === window.localStorage) {
    favoritesSnapshot = names;
    window.dispatchEvent(new Event(FAVORITES_CHANGE_EVENT));
  }
}

function getBrowserStorage(): StorageAdapter {
  if (typeof window === "undefined") {
    throw new Error("Favorites can only be accessed in a browser.");
  }
  return window.localStorage;
}

function getFavoriteStorage(storage?: StorageAdapter): StorageAdapter {
  return storage ?? getBrowserStorage();
}

function normalizeName(name: string): string {
  const normalized = name.trim().toLocaleLowerCase("en-US");
  if (!normalized) {
    throw new Error("A favorite name cannot be empty.");
  }
  return normalized;
}

export function readFavorites(storage?: StorageAdapter): string[] {
  const raw = getFavoriteStorage(storage).getItem(FAVORITES_STORAGE_KEY);
  if (raw === null) {
    return [];
  }

  const parsed: unknown = JSON.parse(raw);
  if (
    !Array.isArray(parsed) ||
    !parsed.every((name) => typeof name === "string" && name.trim().length > 0)
  ) {
    throw new Error("Saved favorites are not a valid list of names.");
  }

  const seen = new Set<string>();
  return parsed.filter((name: string) => {
    const key = normalizeName(name);
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

export function saveFavorite(
  name: string,
  storage?: StorageAdapter,
): string[] {
  const match = dogNames.find(
    (entry) =>
      entry.name.toLocaleLowerCase("en-US") ===
      normalizeName(name),
  );
  if (!match) {
    throw new Error(`"${name}" is not in the local name database.`);
  }

  const targetStorage = getFavoriteStorage(storage);
  const existing = readFavorites(targetStorage);
  if (
    existing.some(
      (favorite) =>
        favorite.toLocaleLowerCase("en-US") ===
        match.name.toLocaleLowerCase("en-US"),
    )
  ) {
    return existing;
  }

  const updated = [...existing, match.name];
  targetStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(updated));
  publishFavorites(updated, targetStorage);
  return updated;
}

export function removeFavorite(
  name: string,
  storage?: StorageAdapter,
): string[] {
  const targetStorage = getFavoriteStorage(storage);
  const key = normalizeName(name);
  const updated = readFavorites(targetStorage).filter(
    (favorite) => favorite.toLocaleLowerCase("en-US") !== key,
  );
  targetStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(updated));
  publishFavorites(updated, targetStorage);
  return updated;
}

export function formatFavoriteList(names: readonly string[]): string {
  if (names.length === 0) {
    throw new Error("Save at least one name before copying or sharing.");
  }
  return `DogNameGen favorites\n${names.join("\n")}`;
}

export async function copyFavoriteList(
  names: readonly string[],
  writeText?: ClipboardWriter,
): Promise<void> {
  const text = formatFavoriteList(names);
  let write = writeText;
  if (!write) {
    if (typeof navigator === "undefined" || !navigator.clipboard) {
      throw new Error("Clipboard access is not available in this browser.");
    }
    write = navigator.clipboard.writeText.bind(navigator.clipboard);
  }
  await write(text);
}

export async function shareFavoriteList(
  names: readonly string[],
  share?: ShareHandler,
): Promise<void> {
  const payload = {
    title: "DogNameGen favorites",
    text: formatFavoriteList(names),
  };
  let send = share;
  if (!send) {
    if (typeof navigator === "undefined" || !navigator.share) {
      throw new Error("Sharing is not available in this browser.");
    }
    send = navigator.share.bind(navigator);
  }
  await send(payload);
}
