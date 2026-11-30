import { useCallback, useMemo, useSyncExternalStore } from "react";

// There are no profiles yet, so everyone shares the "default" list. When
// profiles are added, pass the child's profile id so each child gets their own.
export const DEFAULT_PROFILE_ID = "default";

const CHANGE_EVENT = "kidsstream:my-list-change";
const storageKey = (profileId: string) => `kidsstream:my-list:${profileId}`;

// Only show ids are saved, not whole show objects, so titles and
// descriptions always come fresh from the catalog.

function readRaw(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null; // storage can be blocked (e.g. some private browsing modes)
  }
}

function parse(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange); // changes from other tabs
  window.addEventListener(CHANGE_EVENT, onChange); // changes from this tab
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export function useMyList(profileId: string = DEFAULT_PROFILE_ID) {
  const key = storageKey(profileId);

  // The server can't see localStorage, so it renders with `null` ("not loaded
  // yet"). React then switches to the real value in the browser without a
  // hydration mismatch.
  const raw = useSyncExternalStore(
    subscribe,
    () => readRaw(key) ?? "[]",
    () => null,
  );

  const ids = useMemo(() => parse(raw), [raw]);

  const toggle = useCallback(
    (showId: string) => {
      const current = parse(readRaw(key));
      const next = current.includes(showId)
        ? current.filter((id) => id !== showId)
        : [...current, showId];
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        return;
      }
      window.dispatchEvent(new Event(CHANGE_EVENT));
    },
    [key],
  );

  return {
    ids,
    ready: raw !== null,
    has: (showId: string) => ids.includes(showId),
    toggle,
  };
}
