import { UI_TEXT } from "../data/i18n.js";
import { el, formatTemplate, tr } from "./dom.js";

/**
 * Renders the Pick-Your-Own checklist card allowing visitors to select
 * any subset of temples and build a shareable route.
 */
export function renderCustomBuilder(container, allTemples, pickedIds, lang, handlers) {
  const card = el("div", "builder-card");
  const header = el("div", "builder-header");
  const title = el("h2", "builder-title", tr(UI_TEXT.customHeading, lang));

  const bar = el("div", "builder-bar");
  const countText = formatTemplate(tr(UI_TEXT.selectedCount, lang), { n: pickedIds.size });
  const buildBtn = el(
    "button",
    "btn btn-primary",
    `${tr(UI_TEXT.buildRoute, lang)} (${pickedIds.size})`
  );
  buildBtn.type = "button";
  buildBtn.disabled = pickedIds.size === 0;
  buildBtn.setAttribute("aria-label", `${tr(UI_TEXT.buildRoute, lang)} — ${countText}`);
  buildBtn.addEventListener("click", handlers.onBuildRoute);

  const clearBtn = el("button", "btn", tr(UI_TEXT.clearSelection, lang));
  clearBtn.type = "button";
  clearBtn.disabled = pickedIds.size === 0;
  clearBtn.addEventListener("click", handlers.onClearSelection);

  bar.append(buildBtn, clearBtn);
  header.append(title, bar);

  const list = el("ul", "builder-list");
  for (const temple of allTemples) {
    const li = el("li");
    const label = el("label", "check-row");

    const checkbox = el("input", "check-input");
    checkbox.type = "checkbox";
    checkbox.value = temple.id;
    checkbox.checked = pickedIds.has(temple.id);
    checkbox.addEventListener("change", () => {
      handlers.onToggleTemple(temple.id, checkbox.checked);
      const nextCount = pickedIds.size;
      const nextLabel = formatTemplate(tr(UI_TEXT.selectedCount, lang), { n: nextCount });
      buildBtn.textContent = `${tr(UI_TEXT.buildRoute, lang)} (${nextCount})`;
      buildBtn.disabled = nextCount === 0;
      buildBtn.setAttribute("aria-label", `${tr(UI_TEXT.buildRoute, lang)} — ${nextLabel}`);
      clearBtn.disabled = nextCount === 0;
    });

    const textWrap = el("span", "check-text");
    textWrap.append(
      el("span", "check-name", tr(temple.derasar, lang)),
      el("span", "check-meta", `${tr(temple.mulnayak, lang)} · ${tr(temple.area, lang)}`)
    );

    label.append(checkbox, textWrap);
    li.append(label);
    list.append(li);
  }

  card.append(header, list);

  const backWrap = el("div", "below-actions");
  const backBtn = el("button", "btn", tr(UI_TEXT.showAllRoutes, lang));
  backBtn.type = "button";
  backBtn.addEventListener("click", handlers.onShowAllRoutes);
  backWrap.append(backBtn);

  container.replaceChildren(card, backWrap);
}
