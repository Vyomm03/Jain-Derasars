import { UI_TEXT } from "../data/i18n.js";
import { estimateRouteDistanceMeters, formatDistance } from "../lib/geo.js";
import { buildMapsLegs } from "../lib/maps.js";
import { el, formatTemplate, tr } from "./dom.js";
import {
  chevronIcon,
  copyIcon,
  diyaIcon,
  mapsIcon,
  swapIcon
} from "./icons.js";

function createHoldToConfirmButton(label, onConfirm) {
  const btn = el("button", "btn btn-quiet hold-btn");
  btn.type = "button";
  const fill = el("span", "hold-fill");
  fill.setAttribute("aria-hidden", "true");
  const text = el("span", "", label);
  btn.append(fill, text);

  let timer = null;
  let started = false;
  const HOLD_MS = 850;

  const cancel = () => {
    if (!started) return;
    started = false;
    clearTimeout(timer);
    timer = null;
    fill.style.transition = "transform 180ms cubic-bezier(0.4, 0, 0.2, 1)";
    fill.style.transform = "scaleX(0)";
  };

  const start = () => {
    if (started) return;
    started = true;
    fill.style.transition = `transform ${HOLD_MS}ms linear`;
    fill.style.transform = "scaleX(1)";
    timer = setTimeout(() => {
      started = false;
      fill.style.transition = "none";
      fill.style.transform = "scaleX(0)";
      onConfirm();
    }, HOLD_MS);
  };

  btn.addEventListener("pointerdown", start);
  btn.addEventListener("pointerup", cancel);
  btn.addEventListener("pointerleave", cancel);
  btn.addEventListener("pointercancel", cancel);
  btn.addEventListener("keydown", e => {
    if ((e.key === " " || e.key === "Enter") && !e.repeat) start();
  });
  btn.addEventListener("keyup", e => {
    if (e.key === " " || e.key === "Enter") cancel();
  });

  return btn;
}

function createStopItem(temple, index, lang, visitedIds, onToggleVisited, showRouteBadge) {
  const isVisited = visitedIds.has(temple.id);
  const li = el("li", isVisited ? "yatra-stop is-visited" : "yatra-stop");
  const delayMs = Math.min(index, 7) * 28;
  li.style.animationDelay = `${delayMs}ms`;

  const rail = el("div", "stop-rail");
  rail.append(el("span", "stop-medallion", String(index + 1)));

  const content = el("div", "stop-content");
  content.append(el("p", "stop-name", tr(temple.derasar, lang)));
  content.append(
    el("p", "stop-mulnayak", `${tr(UI_TEXT.mulnayak, lang)} — ${tr(temple.mulnayak, lang)}`)
  );

  const areaParts = [tr(temple.area, lang)];
  if (showRouteBadge && temple._routeLabel) {
    areaParts.push(temple._routeLabel);
  }
  content.append(el("p", "stop-area", areaParts.join(" · ")));

  if (temple.address) {
    content.append(el("p", "stop-address", tr(temple.address, lang)));
  }

  // Drop "Shikhar bandhi: No" clutter — show only when true.
  if (temple.shikharbandi === true) {
    content.append(el("span", "stop-tag", tr(UI_TEXT.shikharbandi, lang)));
  }

  const visitedBtn = el("button", "visited-btn");
  visitedBtn.type = "button";
  visitedBtn.setAttribute("aria-pressed", String(isVisited));
  visitedBtn.setAttribute(
    "aria-label",
    `${tr(UI_TEXT.markVisited, lang)}: ${tr(temple.derasar, lang)}`
  );
  visitedBtn.append(diyaIcon("diya-svg"));
  visitedBtn.addEventListener("click", () => {
    const next = !visitedIds.has(temple.id);
    onToggleVisited(temple.id, next);
    visitedBtn.setAttribute("aria-pressed", String(next));
    li.classList.toggle("is-visited", next);
  });

  li.append(rail, content, visitedBtn);
  return li;
}

/**
 * Renders a smooth, collapsible route card using <button aria-expanded>
 * and grid-template-rows animation.
 */
export function createRouteCard(options, lang) {
  const {
    badge = "",
    title,
    rangeText = "",
    temples,
    travelMode = "walking",
    isOpen = false,
    isNearest = false,
    minDistanceMeters = null,
    note = "",
    visitedIds = new Set(),
    onToggleVisited = () => {},
    onClearVisited = null,
    onCopyLink = null,
    onFlipDirection = null,
    extraActions = [],
    onToggleOpen = null,
    showRouteBadgeOnStops = false,
    shortcut = null
  } = options;

  const cardClasses = ["route-card"];
  if (isOpen) cardClasses.push("is-open");
  if (isNearest) cardClasses.push("is-nearest");

  const article = el("article", cardClasses.join(" "));
  const panelId = `panel-${Math.random().toString(36).slice(2, 9)}`;

  const headerBtn = el("button", "route-header");
  headerBtn.type = "button";
  headerBtn.setAttribute("aria-expanded", String(Boolean(isOpen)));
  headerBtn.setAttribute("aria-controls", panelId);

  if (badge) {
    headerBtn.append(el("span", "route-num", badge));
  }

  const heading = el("span", "route-heading");
  const titleEl = el("h2", "route-title", title);
  heading.append(titleEl);

  const countWord =
    temples.length === 1 ? tr(UI_TEXT.templeSingular, lang) : tr(UI_TEXT.temples, lang);
  const metaParts = [`${temples.length} ${countWord}`];

  if (rangeText) metaParts.push(rangeText);

  const routeDist = estimateRouteDistanceMeters(temples);
  if (routeDist > 0) {
    metaParts.push(`~${formatDistance(routeDist)}`);
  }

  const visitedHere = temples.filter(t => visitedIds.has(t.id)).length;
  if (visitedHere > 0) {
    metaParts.push(
      formatTemplate(tr(UI_TEXT.visitedCount, lang), {
        n: visitedHere,
        total: temples.length
      })
    );
  }

  const metaEl = el("p", "route-meta");
  if (isNearest && Number.isFinite(minDistanceMeters)) {
    metaEl.append(
      el("span", "nearest-tag", tr(UI_TEXT.nearestBadge, lang)),
      document.createTextNode(
        ` · ${formatDistance(minDistanceMeters)} ${tr(UI_TEXT.awaySuffix, lang)} · `
      )
    );
  } else if (Number.isFinite(minDistanceMeters)) {
    metaEl.append(
      document.createTextNode(
        `${formatDistance(minDistanceMeters)} ${tr(UI_TEXT.awaySuffix, lang)} · `
      )
    );
  }
  metaEl.append(document.createTextNode(metaParts.join(" · ")));
  heading.append(metaEl);

  const chevWrap = el("span", "chevron-wrap");
  chevWrap.setAttribute("aria-hidden", "true");
  chevWrap.append(chevronIcon("chevron"));

  headerBtn.append(heading, chevWrap);

  const panel = el("div", "accordion-panel");
  panel.id = panelId;
  panel.setAttribute("role", "region");
  panel.setAttribute("aria-label", title);

  const inner = el("div", "accordion-inner");

  if (note) {
    inner.append(el("p", "panel-note", note));
  }

  const list = el("ol", "yatra-path");
  temples.forEach((temple, idx) => {
    list.append(
      createStopItem(
        temple,
        idx,
        lang,
        visitedIds,
        onToggleVisited,
        showRouteBadgeOnStops
      )
    );

    const nextTemple = temples[idx + 1];
    if (
      shortcut &&
      nextTemple &&
      ((temple.id === shortcut.stopA && nextTemple.id === shortcut.stopB) ||
        (temple.id === shortcut.stopB && nextTemple.id === shortcut.stopA))
    ) {
      const shortcutLi = el("li", "yatra-shortcut");
      const fig = el("figure", "shortcut-figure");
      const img = el("img", "shortcut-img");
      img.src = shortcut.imageSrc;
      img.alt = shortcut.alt;
      img.loading = "lazy";
      const cap = el("figcaption", "shortcut-caption", shortcut.caption);
      fig.append(img, cap);
      shortcutLi.append(fig);
      list.append(shortcutLi);
    }
  });
  inner.append(list);

  // Actions at the end of the expanded route
  const actionsWrap = el("div", "card-actions");

  if (temples.length > 0) {
    const legs = buildMapsLegs(temples, travelMode);
    for (const leg of legs) {
      const label = leg.part
        ? formatTemplate(tr(UI_TEXT.startPart, lang), { n: leg.part })
        : tr(UI_TEXT.start, lang);
      const link = el("a", "btn btn-primary");
      link.href = leg.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", `${label} – ${title}`);
      link.append(mapsIcon("icon"), el("span", "", label));
      actionsWrap.append(link);
    }
  }

  const secondaryRow = el("div", "secondary-row");
  if (onCopyLink) {
    const copyBtn = el("button", "btn btn-quiet");
    copyBtn.type = "button";
    copyBtn.append(copyIcon("icon"), el("span", "", tr(UI_TEXT.copyLink, lang)));
    copyBtn.addEventListener("click", () => onCopyLink(copyBtn));
    secondaryRow.append(copyBtn);
  }

  if (onFlipDirection && temples.length >= 2) {
    const flipBtn = el("button", "btn btn-quiet");
    flipBtn.type = "button";
    flipBtn.append(swapIcon("icon"), el("span", "", tr(UI_TEXT.flipDirection, lang)));
    flipBtn.addEventListener("click", onFlipDirection);
    secondaryRow.append(flipBtn);
  }

  for (const act of extraActions) {
    const btn = el("button", "btn btn-quiet", act.label);
    btn.type = "button";
    btn.disabled = Boolean(act.disabled);
    btn.addEventListener("click", act.onClick);
    secondaryRow.append(btn);
  }

  if (onClearVisited && visitedHere > 0) {
    secondaryRow.append(
      createHoldToConfirmButton(tr(UI_TEXT.holdToClearVisited, lang), onClearVisited)
    );
  }

  if (secondaryRow.children.length > 0) {
    actionsWrap.append(secondaryRow);
  }
  inner.append(actionsWrap);
  panel.append(inner);

  headerBtn.addEventListener("click", () => {
    const openNext = !article.classList.contains("is-open");
    article.classList.toggle("is-open", openNext);
    headerBtn.setAttribute("aria-expanded", String(openNext));
    if (onToggleOpen) onToggleOpen(openNext);
  });

  article.append(headerBtn, panel);
  return article;
}
