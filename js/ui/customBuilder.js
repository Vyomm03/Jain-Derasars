import { UI_TEXT } from "../data/i18n.js";
import { el, formatTemplate, tr } from "./dom.js";
import { checkIcon, closeIcon, searchIcon } from "./icons.js";

/**
 * Renders the grouped, searchable Pick-Your-Own checklist with soft checkboxes
 * and a safe-area-aware sticky bottom bar.
 */
export function renderCustomBuilder({
  container,
  stickyRoot,
  curatedRoutes,
  pickedIds,
  pickerQuery,
  lang,
  matchTemple,
  handlers
}) {
  const card = el("div", "builder-card");
  const top = el("div", "builder-top");

  const headerRow = el("div", "view-header");
  headerRow.style.marginBottom = "0";
  headerRow.append(el("h2", "view-title", tr(UI_TEXT.customHeading, lang)));
  const cancelTop = el("button", "btn btn-quiet", tr(UI_TEXT.showAllRoutes, lang));
  cancelTop.type = "button";
  cancelTop.addEventListener("click", handlers.onShowAllRoutes);
  headerRow.append(cancelTop);

  const searchWrap = el("div", "search-wrap");
  const label = el("label", "sr-only", tr(UI_TEXT.searchLabel, lang));
  label.htmlFor = "picker-search";
  const input = el("input", "search-input");
  input.id = "picker-search";
  input.type = "search";
  input.value = pickerQuery;
  input.placeholder = tr(UI_TEXT.searchPlaceholder, lang);
  input.autocomplete = "off";

  const clearSearch = el(
    "button",
    pickerQuery ? "search-clear visible" : "search-clear"
  );
  clearSearch.type = "button";
  clearSearch.setAttribute("aria-label", tr(UI_TEXT.clearSearch, lang));
  clearSearch.append(closeIcon("icon"));

  searchWrap.append(searchIcon("icon search-icon"), label, input, clearSearch);
  top.append(headerRow, searchWrap);

  const groupsWrap = el("div");

  // Sticky bottom bar (appears when >= 1 temple selected)
  const stickyBar = el("div", pickedIds.size > 0 ? "sticky-bar visible" : "sticky-bar");
  const stickyCount = el(
    "span",
    "sticky-count",
    formatTemplate(tr(UI_TEXT.selectedCount, lang), { n: pickedIds.size })
  );
  stickyCount.setAttribute("aria-live", "polite");

  const stickyActions = el("div", "sticky-actions");
  const clearSelBtn = el("button", "btn btn-quiet", tr(UI_TEXT.clearSelection, lang));
  clearSelBtn.type = "button";
  clearSelBtn.addEventListener("click", handlers.onClearSelection);

  const buildBtn = el("button", "btn btn-primary", tr(UI_TEXT.buildRoute, lang));
  buildBtn.type = "button";
  buildBtn.disabled = pickedIds.size === 0;
  buildBtn.addEventListener("click", handlers.onBuildRoute);

  stickyActions.append(clearSelBtn, buildBtn);
  stickyBar.append(stickyCount, stickyActions);

  const updateSticky = () => {
    const count = pickedIds.size;
    stickyCount.textContent = formatTemplate(tr(UI_TEXT.selectedCount, lang), { n: count });
    buildBtn.disabled = count === 0;
    stickyBar.classList.toggle("visible", count > 0);
  };

  const renderGroups = query => {
    groupsWrap.replaceChildren();
    let totalShown = 0;

    for (const route of curatedRoutes) {
      const matching = query
        ? route.temples.filter(t => matchTemple(t, query))
        : route.temples;
      if (matching.length === 0) continue;
      totalShown += matching.length;

      const groupTitle = el(
        "h3",
        "builder-group-title",
        `${route.number}. ${tr(route.range || route.name, lang)}`
      );
      const ul = el("ul", "builder-list");

      for (const temple of matching) {
        const li = el("li");
        const isSelected = pickedIds.has(temple.id);
        const row = el("label", isSelected ? "pick-row is-selected" : "pick-row");

        const checkbox = el("input", "pick-input");
        checkbox.type = "checkbox";
        checkbox.value = temple.id;
        checkbox.checked = isSelected;

        const softCheck = el("span", "soft-check");
        softCheck.setAttribute("aria-hidden", "true");
        softCheck.append(checkIcon("check-svg"));

        const textWrap = el("span", "pick-text");
        textWrap.append(
          el("span", "pick-name", tr(temple.derasar, lang)),
          el("span", "pick-meta", `${tr(temple.mulnayak, lang)} · ${tr(temple.area, lang)}`)
        );

        checkbox.addEventListener("change", () => {
          row.classList.toggle("is-selected", checkbox.checked);
          handlers.onToggleTemple(temple.id, checkbox.checked);
          updateSticky();
        });

        row.append(checkbox, softCheck, textWrap);
        li.append(row);
        ul.append(li);
      }

      groupsWrap.append(groupTitle, ul);
    }

    if (totalShown === 0) {
      const empty = el("div", "empty-state");
      empty.style.border = "0";
      empty.style.boxShadow = "none";
      empty.append(el("p", "", tr(UI_TEXT.noResults, lang)));
      const reset = el("button", "btn", tr(UI_TEXT.resetFilters, lang));
      reset.type = "button";
      reset.addEventListener("click", () => {
        input.value = "";
        clearSearch.classList.remove("visible");
        handlers.onPickerSearch("");
        renderGroups("");
        input.focus();
      });
      empty.append(reset);
      groupsWrap.append(empty);
    }
  };

  input.addEventListener("input", () => {
    clearSearch.classList.toggle("visible", input.value.length > 0);
    handlers.onPickerSearch(input.value);
    renderGroups(input.value);
  });

  clearSearch.addEventListener("click", () => {
    input.value = "";
    clearSearch.classList.remove("visible");
    handlers.onPickerSearch("");
    renderGroups("");
    input.focus();
  });

  renderGroups(pickerQuery);
  card.append(top, groupsWrap);

  container.replaceChildren(card);
  stickyRoot.replaceChildren(stickyBar);
}
