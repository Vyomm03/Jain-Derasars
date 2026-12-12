/**
 * Encodes and decodes custom temple selections in URL query parameter `?r=...`
 * so users can share routes without any backend.
 */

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

export function buildShareUrl(ids, locationObj = window.location) {
  const base = locationObj.origin && locationObj.origin !== "null"
    ? locationObj.origin + locationObj.pathname
    : locationObj.href.split("?")[0].split("#")[0];

  if (!ids || ids.length === 0) return base;
  const encoded = ids.map(toCompactToken).join(",");
  return `${base}?r=${encodeURIComponent(encoded)}`;
}

export function syncUrlSelection(ids) {
  if (typeof window === "undefined" || !window.history?.replaceState) return;
  const nextUrl = buildShareUrl(ids, window.location);
  window.history.replaceState(null, "", nextUrl);
}
