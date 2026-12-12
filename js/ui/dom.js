/**
 * Small DOM and localization helpers.
 */

export function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function tr(obj, lang) {
  return (obj && (obj[lang] || obj.en)) || "";
}

export function formatTemplate(template, vars) {
  let result = template;
  for (const [key, val] of Object.entries(vars)) {
    result = result.replaceAll(`{${key}}`, String(val));
  }
  return result;
}

export function isValidTemple(t) {
  return (
    Boolean(t) &&
    Number.isFinite(t.lat) &&
    Math.abs(t.lat) <= 90 &&
    Number.isFinite(t.lng) &&
    Math.abs(t.lng) <= 180 &&
    typeof t.shikharbandi === "boolean" &&
    [t.derasar, t.mulnayak, t.area].every(f => f && f.en)
  );
}
