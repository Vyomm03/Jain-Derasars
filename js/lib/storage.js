/**
 * Safe localStorage helpers for UI preferences only (language + visited marks).
 * Location is never persisted.
 */
const LANG_KEY = "yatra_lang";
const VISITED_KEY = "yatra_visited";
const VALID_LANGS = new Set(["en", "hi", "gu"]);

export function loadSavedLang() {
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    return saved && VALID_LANGS.has(saved) ? saved : null;
  } catch {
    return null;
  }
}

export function saveLang(lang) {
  try {
    if (VALID_LANGS.has(lang)) window.localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Ignore storage errors in private browsing.
  }
}

export function detectBrowserLang() {
  try {
    const langs = navigator.languages || [navigator.language || ""];
    for (const raw of langs) {
      const code = String(raw).toLowerCase();
      if (code.startsWith("hi")) return "hi";
      if (code.startsWith("gu")) return "gu";
      if (code.startsWith("en")) return "en";
    }
  } catch {
    // Fallback below.
  }
  return "en";
}

export function loadVisitedIds(validIdSet) {
  const result = new Set();
  try {
    const raw = window.localStorage.getItem(VISITED_KEY);
    if (!raw) return result;
    const arr = JSON.parse(raw);
    if (Array.isArray(arr)) {
      for (const id of arr) {
        if (validIdSet.has(id)) result.add(id);
      }
    }
  } catch {
    // Ignore malformed or blocked storage.
  }
  return result;
}

export function saveVisitedIds(visitedSet) {
  try {
    window.localStorage.setItem(VISITED_KEY, JSON.stringify([...visitedSet]));
  } catch {
    // Ignore storage errors.
  }
}
