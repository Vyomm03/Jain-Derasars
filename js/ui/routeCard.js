import { UI_TEXT } from "../data/i18n.js";
import { formatDistance } from "../lib/geo.js";
import { buildMapsLegs } from "../lib/maps.js";
import { el, formatTemplate, tr } from "./dom.js";

function createTempleItem(temple, index, lang) {
  const li = el("li");
  const num = el("span", "num", `${index + 1}.`);
  const dl = el("dl");

  const fields = [
    ["derasar", tr(temple.derasar, lang)],
    ["mulnayak", tr(temple.mulnayak, lang)],
    ["area", tr(temple.area, lang)],
    ["shikharbandi", tr(temple.shikharbandi ? UI_TEXT.yes : UI_TEXT.no, lang)]
  ];

  for (const [key, value] of fields) {
    const row = el("div");
    row.append(el("dt", "", tr(UI_TEXT[key], lang)), el("dd", "", value));
    dl.append(row);
  }

  li.append(num, dl);
  return li;
}

/**
 * Renders a collapsible <details> route card used across curated, near-me,
 * Tirthankar-filtered, and custom routes.
 */
export function createRouteCard(options, lang) {
  const {
    title,
    temples,
    isOpen = false,
    isNearest = false,
    minDistanceMeters = null,
    subtitleNote = "",
    extraActions = [],
    onToggle = null
  } = options;

  const classes = [];
  if (isOpen) classes.push("no-anim");
  if (isNearest) classes.push("is-nearest");

  const details = el("details", classes.join(" "));
  details.open = Boolean(isOpen);
  details.addEventListener("toggle", () => {
    if (!details.open) details.classList.remove("no-anim");
    if (onToggle) onToggle(details.open);
  });

  const summary = el("summary");
  const heading = el("span");
  heading.append(el("span", "route-name", title));

  const countWord =
    temples.length === 1 ? tr(UI_TEXT.templeSingular, lang) : tr(UI_TEXT.temples, lang);
  const countLine = el("span", "route-count");
  countLine.append(document.createTextNode(`${temples.length} ${countWord}`));

  if (Number.isFinite(minDistanceMeters)) {
    countLine.append(document.createTextNode(" · "));
    if (isNearest) {
      countLine.append(
        el("span", "route-nearest", tr(UI_TEXT.nearestBadge, lang)),
        document.createTextNode(" · ")
      );
    }
    countLine.append(
      document.createTextNode(`${formatDistance(minDistanceMeters)} ${tr(UI_TEXT.awaySuffix, lang)}`)
    );
  }

  heading.append(countLine);

  const chevron = el("span", "chevron");
  chevron.setAttribute("aria-hidden", "true");
  summary.append(heading, chevron);

  const body = el("div", "body");

  if (temples.length > 0) {
    const legs = buildMapsLegs(temples);
    const linksWrap = el("div", "actions-stack");

    for (const leg of legs) {
      const label = leg.part
        ? formatTemplate(tr(UI_TEXT.startPart, lang), { n: leg.part })
        : tr(UI_TEXT.start, lang);
      const link = el("a", "start", label);
      link.href = leg.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", `${label} – ${title}`);
      linksWrap.append(link);
    }
    body.append(linksWrap);
  }

  if (subtitleNote) {
    body.append(el("p", "card-note", subtitleNote));
  }

  if (extraActions.length > 0) {
    const actionsRow = el("div", "card-actions");
    for (const action of extraActions) {
      const btn = el("button", "btn", action.label);
      btn.type = "button";
      btn.disabled = Boolean(action.disabled);
      btn.addEventListener("click", action.onClick);
      actionsRow.append(btn);
    }
    body.append(actionsRow);
  }

  const list = el("ol");
  temples.forEach((temple, idx) => list.append(createTempleItem(temple, idx, lang)));
  body.append(list);

  details.append(summary, body);
  return details;
}
