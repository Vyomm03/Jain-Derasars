import { UI_TEXT } from "../data/i18n.js";
import { el, tr } from "./dom.js";
import {
  chevronIcon,
  closeIcon,
  locationIcon,
  searchIcon
} from "./icons.js";

/**
 * Renders the primary actions, Walk/Drive toggle, search field, and Tirthankar trigger.
 * Keeps the search <input> mounted across state updates when typing to preserve focus.
 */
export function renderControls(container, state, selectedTirthankarName, handlers) {
  const {
    lang,
    mode,
    userPos,
    isLocating,
    travelMode,
    searchQuery,
    status
  } = state;

  // Primary action hierarchy
  const primaryRow = el("div", "primary-actions");

  const nearestClasses = isLocating ? "btn btn-primary btn-progress" : "btn btn-primary";
  const nearestBtn = el("button", nearestClasses);
  nearestBtn.type = "button";
  nearestBtn.disabled = isLocating;
  if (isLocating) nearestBtn.setAttribute("aria-busy", "true");
  nearestBtn.append(
    locationIcon("icon"),
    el(
      "span",
      "",
      isLocating
        ? tr(UI_TEXT.locating, lang)
        : userPos
          ? tr(UI_TEXT.refreshLocation, lang)
          : tr(UI_TEXT.findNearest, lang)
    )
  );
  nearestBtn.addEventListener("click", handlers.onFindNearest);

  const isCustomMode = mode === "custom-pick" || mode === "custom-route";
  const pickBtn = el("button", "btn", tr(UI_TEXT.pickYourOwn, lang));
  pickBtn.type = "button";
  pickBtn.setAttribute("aria-pressed", String(isCustomMode));
  pickBtn.addEventListener("click", handlers.onTogglePickMode);

  const nearMeBtn = el("button", "btn btn-quiet", tr(UI_TEXT.nearMeBtn, lang));
  nearMeBtn.type = "button";
  nearMeBtn.disabled = isLocating;
  nearMeBtn.setAttribute("aria-pressed", String(mode === "near-me"));
  nearMeBtn.addEventListener("click", handlers.onNearMe);

  primaryRow.append(nearestBtn, pickBtn, nearMeBtn);

  // Quiet row: location privacy note + Walk/Drive toggle
  const quietRow = el("div", "quiet-actions");
  quietRow.append(el("p", "privacy-note", tr(UI_TEXT.locationPrivacy, lang)));

  const modeToggle = el("div", "mode-toggle");
  modeToggle.setAttribute("role", "group");
  modeToggle.setAttribute("aria-label", tr(UI_TEXT.travelModeLabel, lang));

  const walkBtn = el("button", "", tr(UI_TEXT.walkMode, lang));
  walkBtn.type = "button";
  walkBtn.setAttribute("aria-pressed", String(travelMode === "walking"));
  walkBtn.addEventListener("click", () => handlers.onTravelMode("walking"));

  const driveBtn = el("button", "", tr(UI_TEXT.driveMode, lang));
  driveBtn.type = "button";
  driveBtn.setAttribute("aria-pressed", String(travelMode === "driving"));
  driveBtn.addEventListener("click", () => handlers.onTravelMode("driving"));

  modeToggle.append(walkBtn, driveBtn);
  quietRow.append(modeToggle);

  // Search + Tirthankar Filter row
  const filterRow = el("div", "filter-row");

  const searchWrap = el("div", "search-wrap");
  const sIcon = searchIcon("icon search-icon");
  const searchLabel = el("label", "sr-only", tr(UI_TEXT.searchLabel, lang));
  searchLabel.htmlFor = "temple-search";

  const searchInput = el("input", "search-input");
  searchInput.id = "temple-search";
  searchInput.type = "search";
  searchInput.value = searchQuery;
  searchInput.placeholder = tr(UI_TEXT.searchPlaceholder, lang);
  searchInput.autocomplete = "off";

  const clearBtn = el(
    "button",
    searchQuery ? "search-clear visible" : "search-clear"
  );
  clearBtn.type = "button";
  clearBtn.setAttribute("aria-label", tr(UI_TEXT.clearSearch, lang));
  clearBtn.append(closeIcon("icon"));

  searchInput.addEventListener("input", () => {
    clearBtn.classList.toggle("visible", searchInput.value.length > 0);
    handlers.onSearchInput(searchInput.value);
  });

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    clearBtn.classList.remove("visible");
    handlers.onSearchInput("");
    searchInput.focus();
  });

  searchWrap.append(sIcon, searchLabel, searchInput, clearBtn);

  const filterTrigger = el("button", "btn filter-trigger");
  filterTrigger.id = "tirthankar-trigger";
  filterTrigger.type = "button";
  filterTrigger.setAttribute("aria-haspopup", "listbox");
  filterTrigger.setAttribute("aria-expanded", "false");
  filterTrigger.setAttribute("aria-pressed", String(mode === "tirthankar"));
  const filterText =
    mode === "tirthankar" && selectedTirthankarName
      ? selectedTirthankarName
      : tr(UI_TEXT.tirthankarLabel, lang);
  filterTrigger.append(el("span", "", filterText), chevronIcon("chevron"));
  filterTrigger.addEventListener("click", () =>
    handlers.onOpenTirthankar(filterTrigger)
  );

  filterRow.append(searchWrap, filterTrigger);

  const statusLine = el(
    "p",
    status && status.isError ? "status-line status-error" : "status-line",
    status ? status.text : ""
  );
  statusLine.setAttribute("aria-live", "polite");

  container.replaceChildren(primaryRow, quietRow, filterRow, statusLine);
}
