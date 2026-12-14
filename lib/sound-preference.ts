const SOUND_STORAGE_KEY = "dognamegen:sound-enabled:v1";
const SOUND_CHANGE_EVENT = "dognamegen:sound-preference-changed";

let soundEnabledSnapshot = false;

export function getSoundEnabledSnapshot(): boolean {
  return soundEnabledSnapshot;
}

export function getServerSoundEnabledSnapshot(): boolean {
  return false;
}

export function subscribeToSoundPreference(
  onChange: () => void,
): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const refreshFromStorage = () => {
    soundEnabledSnapshot =
      window.localStorage.getItem(SOUND_STORAGE_KEY) === "true";
    onChange();
  };

  window.addEventListener("storage", refreshFromStorage);
  window.addEventListener(SOUND_CHANGE_EVENT, onChange);
  soundEnabledSnapshot =
    window.localStorage.getItem(SOUND_STORAGE_KEY) === "true";

  return () => {
    window.removeEventListener("storage", refreshFromStorage);
    window.removeEventListener(SOUND_CHANGE_EVENT, onChange);
  };
}

export function saveSoundPreference(enabled: boolean): void {
  window.localStorage.setItem(SOUND_STORAGE_KEY, String(enabled));
  soundEnabledSnapshot = enabled;
  window.dispatchEvent(new Event(SOUND_CHANGE_EVENT));
}
