/**
 * Inline SVG icons (1.5px stroke, round caps/joins, aria-hidden).
 * Zero external icon fonts or emojis.
 */
const SVG_NS = "http://www.w3.org/2000/svg";

function makeSvg(viewBox, className, children) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", viewBox);
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.5");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  if (className) svg.setAttribute("class", className);
  svg.innerHTML = children;
  return svg;
}

export function archMarkIcon(className = "arch-mark") {
  return makeSvg(
    "0 0 28 24",
    className,
    '<path d="M3 21V13C3 8.5 8 5.2 14 2.5C20 5.2 25 8.5 25 13V21"/><path d="M8 21V14.5C8 11.4 10.7 9 14 7.5C17.3 9 20 11.4 20 14.5V21"/>'
  );
}

export function locationIcon(className = "icon") {
  return makeSvg(
    "0 0 24 24",
    className,
    '<circle cx="12" cy="10" r="3"/><path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z"/>'
  );
}

export function searchIcon(className = "icon") {
  return makeSvg(
    "0 0 24 24",
    className,
    '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'
  );
}

export function closeIcon(className = "icon") {
  return makeSvg(
    "0 0 24 24",
    className,
    '<path d="M6 6l12 12M18 6L6 18"/>'
  );
}

export function chevronIcon(className = "chevron") {
  return makeSvg(
    "0 0 24 24",
    className,
    '<path d="M6 9l6 6 6-6"/>'
  );
}

export function mapsIcon(className = "icon") {
  return makeSvg(
    "0 0 24 24",
    className,
    '<path d="M3 11l18-8-8 18-2.5-7.5L3 11z"/>'
  );
}

export function checkIcon(className = "check-svg") {
  return makeSvg(
    "0 0 24 24",
    className,
    '<path class="check-path" d="M5 12.5l4.5 4.5L19 7.5"/>'
  );
}

export function filterIcon(className = "icon") {
  return makeSvg(
    "0 0 24 24",
    className,
    '<path d="M4 6h16M7 12h10M10 18h4"/>'
  );
}

export function copyIcon(className = "icon") {
  return makeSvg(
    "0 0 24 24",
    className,
    '<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 9V6.5A2.5 2.5 0 0 0 12.5 4h-6A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15H9"/>'
  );
}

export function swapIcon(className = "icon") {
  return makeSvg(
    "0 0 24 24",
    className,
    '<path d="M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3"/>'
  );
}

export function diyaIcon(className = "diya-svg") {
  return makeSvg(
    "0 0 24 24",
    className,
    '<path class="diya-flame" d="M12 4.5c2 2.4 2.8 4.4 2.8 6a2.8 2.8 0 0 1-5.6 0c0-1.6.8-3.6 2.8-6z"/><path class="diya-bowl" d="M4.5 14.5h15c-.8 3.2-3.7 5-7.5 5s-6.7-1.8-7.5-5z"/>'
  );
}
