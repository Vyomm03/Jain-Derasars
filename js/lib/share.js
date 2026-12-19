/**
 * Encodes and decodes custom temple selections (`?r=...`) and language (`?lang=...`)
 * in URL query parameters so routes can be shared without any backend.
 */
const VALID_LANGS = new Set(["en", "hi", "gu"]);

function toCompactToken(id) {
  const match = /^T0*(\d+)$/i.exec(id);
  return match ? match[1] : id;
}

function resolveToken(token, byId) {
  const clean = token.trim();
  if (!clean) return null;
  if (byId.has(clean)) return clean;
  if (/^\d+$/.test(clean)) {
    const padded = "T" + clean.padStart(2, "0");
    if (byId.has(padded)) return padded;
    const raw = "T" + clean;
    if (byId.has(raw)) return raw;
  }
  return null;
}

export function decodeSelectionFromSearch(search, byId) {
  if (!search) return [];
  const params = new URLSearchParams(search);
  const raw = params.get("r") || params.get("route");
  if (!raw) return [];

  const seen = new Set();
  const ids = [];
  for (const part of raw.split(",")) {
    const id = resolveToken(part, byId);
    if (id && !seen.has(id)) {
      seen.add(id);
      ids.push(id);
    }
  }
  return ids;
}

export function decodeLangFromSearch(search) {
  if (!search) return null;
  const params = new URLSearchParams(search);
  const lang = (params.get("lang") || "").trim().toLowerCase();
  return VALID_LANGS.has(lang) ? lang : null;
}

export function buildShareUrl(ids, lang = "en", locationObj = window.location) {
  const base =
    locationObj.origin && locationObj.origin !== "null"
      ? locationObj.origin + locationObj.pathname
      : locationObj.href.split("?")[0].split("#")[0];

  const params = new URLSearchParams();
  if (ids && ids.length > 0) {
    params.set("r", ids.map(toCompactToken).join(","));
  }
  if (lang && lang !== "en" && VALID_LANGS.has(lang)) {
    params.set("lang", lang);
  }
  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}

export function syncUrlSelection(ids, lang = "en") {
  if (typeof window === "undefined" || !window.history?.replaceState) return;
  const nextUrl = buildShareUrl(ids, lang, window.location);
  window.history.replaceState(null, "", nextUrl);
}
