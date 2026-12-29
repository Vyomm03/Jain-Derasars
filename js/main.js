import { CONFIG } from "./data/config.js";
import { UI_TEXT } from "./data/i18n.js";
import { ROUTES } from "./data/routes.js";
import { TEMPLES } from "./data/temples.js";
import { TIRTHANKAR_BY_ID, TIRTHANKARS } from "./data/tirthankars.js";
import {
  computeRouteMinDistance,
  getUserLocation,
  orderNearestPath,
  orientRouteForUser,
  pickNearestTemples
} from "./lib/geo.js";
import {
  buildShareUrl,
  decodeLangFromSearch,
  decodeSelectionFromSearch,
  syncUrlSelection
} from "./lib/share.js";
import {
  detectBrowserLang,
  loadSavedLang,
  loadVisitedIds,
  saveLang,
  saveVisitedIds
} from "./lib/storage.js";
import { renderControls } from "./ui/controls.js";
import { renderCustomBuilder } from "./ui/customBuilder.js";
import { el, isValidTemple, tr } from "./ui/dom.js";
import { openTirthankarSheet } from "./ui/filterSheet.js";
import { archMarkIcon } from "./ui/icons.js";
import { createRouteCard } from "./ui/routeCard.js";

// Normalize search queries so common spelling variants match cleanly.
function normalizeSearch(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/aa/g, "a")
    .replace(/ee/g, "i")
    .replace(/oo/g, "u")
    .replace(/sh/g, "s")
    .replace(/dh/g, "d")
    .replace(/bh/g, "b")
    .replace(/ph/g, "f")
    .replace(/w/g, "v")
    .replace(/uhassagaram/g, "uvasaggaharam")
    .replace(/chikoowadi/g, "chikuwadi")
    .replace(/galli/g, "gali")
    .replace(/gully/g, "gali")
    .replace(/\s+/g, " ")
    .trim();
}

// Index and validate temples once at startup.
const byId = new Map();
const validTemples = [];
for (const temple of TEMPLES) {
  if (!temple || !temple.id) {
    console.warn("Temple without an id skipped", temple);
    continue;
  }
  if (byId.has(temple.id)) {
    console.warn("Duplicate temple id skipped: " + temple.id);
    continue;
  }
  if (!isValidTemple(temple)) {
    console.warn("Malformed temple skipped: " + temple.id);
    continue;
  }
  byId.set(temple.id, temple);
  validTemples.push(temple);
}

// Resolve curated routes once and tag each temple with its parent route label.
const curatedRoutes = ROUTES.map(route => ({
  id: route.id,
  number: route.number,
  name: route.name,
  range: route.range,
  temples: (route.stops || []).reduce((list, id) => {
    const temple = byId.get(id);
    if (temple) {
      temple._routeNumber = route.number;
      list.push(temple);
    } else {
      console.warn("Missing or malformed temple skipped: " + id);
    }
    return list;
  }, [])
}));

function matchTemple(temple, query) {
  const normQ = normalizeSearch(query);
  if (!normQ) return true;
  const fields = [
    temple.derasar?.en,
    temple.derasar?.hi,
    temple.derasar?.gu,
    temple.mulnayak?.en,
    temple.mulnayak?.hi,
    temple.mulnayak?.gu,
    temple.area?.en,
    temple.area?.hi,
    temple.area?.gu,
    temple.address?.en,
    temple.address?.hi,
    temple.address?.gu
  ];
  return fields.some(val => normalizeSearch(val).includes(normQ));
}

// Build populated Tirthankar options with counts.
const tirthankarCounts = new Map();
for (const temple of validTemples) {
  if (temple.tirthankar === undefined || temple.tirthankar === null) continue;
  const key = String(temple.tirthankar);
  tirthankarCounts.set(key, (tirthankarCounts.get(key) || 0) + 1);
}

const tirthankarOptions = TIRTHANKARS.filter(item =>
  tirthankarCounts.has(String(item.id))
).map(item => ({
  id: item.id,
  name: item.name,
  count: tirthankarCounts.get(String(item.id))
}));

// Initial state hydration (URL -> localStorage -> browser language)
const initialLang =
  decodeLangFromSearch(window.location.search) ||
  loadSavedLang() ||
  detectBrowserLang();
const initialSharedIds = decodeSelectionFromSearch(window.location.search, byId);
const initialVisited = loadVisitedIds(new Set(byId.keys()));

const state = {
  lang: initialLang,
  mode: initialSharedIds.length > 0 ? "custom-route" : "routes",
  userPos: null,
  isLocating: false,
  travelMode: CONFIG.TRAVEL_MODE,
  selectedTirthankar: "all",
  searchQuery: "",
  pickerQuery: "",
  pickedIds: new Set(initialSharedIds),
  customOrderIds: initialSharedIds,
  isSharedRoute: initialSharedIds.length > 0,
  sortCustomNearest: false,
  openRouteIds: new Set(),
  flippedRouteIds: new Set(),
  visitedIds: initialVisited,
  status: null, // { key, isError }
  totalTemples: validTemples.length
};

// Mount brand arch mark once.
const brandMark = document.getElementById("brand-mark");
if (brandMark) brandMark.replaceChildren(archMarkIcon("arch-mark"));

// Toast notification helper
let toastTimer = null;
function showToast(text) {
  const toastEl = document.getElementById("toast-root");
  if (!toastEl) return;
  clearTimeout(toastTimer);
  toastEl.textContent = text;
  toastEl.classList.add("visible");
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("visible");
  }, 2600);
}

function setStatus(key, isError = false) {
  state.status = key ? { key, isError } : null;
}

function updateLangIndicator() {
  const order = { en: 0, hi: 1, gu: 2 };
  const idx = order[state.lang] ?? 0;
  const indicator = document.getElementById("lang-indicator");
  if (indicator) indicator.style.transform = `translateX(${idx * 100}%)`;
}

function getStickyRoot() {
  let root = document.getElementById("sticky-builder-root");
  if (!root) {
    root = el("div");
    root.id = "sticky-builder-root";
    document.body.append(root);
  }
  return root;
}

function decorateStopRouteLabel(temple) {
  if (!temple._routeNumber) return temple;
  const r = curatedRoutes.find(item => item.number === temple._routeNumber);
  return {
    ...temple,
    _routeLabel: r ? `R${r.number}` : ""
  };
}

function handleToggleVisited(id, visited) {
  if (visited) state.visitedIds.add(id);
  else state.visitedIds.delete(id);
  saveVisitedIds(state.visitedIds);
}

function handleClearVisited() {
  state.visitedIds.clear();
  saveVisitedIds(state.visitedIds);
  showToast(tr(UI_TEXT.visitedCleared, state.lang));
  renderContentOnly();
}

async function copyShareLink(ids) {
  const url = buildShareUrl(ids, state.lang, window.location);
  if (ids && ids.length > 0 && state.mode === "custom-route") {
    syncUrlSelection(ids, state.lang);
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(url);
      showToast(tr(UI_TEXT.linkCopied, state.lang));
      return;
    } catch {
      // Fallback below.
    }
  }
  showToast(tr(UI_TEXT.copyFallback, state.lang));
}

async function ensureUserLocation(forceRefresh = false) {
  if (state.userPos && !forceRefresh) return state.userPos;
  state.isLocating = true;
  setStatus(null);
  render();

  try {
    state.userPos = await getUserLocation();
    return state.userPos;
  } catch (err) {
    const key = err && UI_TEXT[err.message] ? err.message : "geoUnavailable";
    setStatus(key, true);
    showToast(tr(UI_TEXT[key], state.lang));
    return null;
  } finally {
    state.isLocating = false;
    render();
  }
}

function showAllRoutes() {
  state.mode = "routes";
  state.selectedTirthankar = "all";
  state.searchQuery = "";
  state.isSharedRoute = false;
  setStatus(state.userPos ? "sortedByDistance" : null);
  syncUrlSelection([], state.lang);
  render();
}

async function handleFindNearest() {
  const pos = await ensureUserLocation(true);
  if (!pos) return;
  state.mode = "routes";
  state.selectedTirthankar = "all";
  state.searchQuery = "";
  setStatus("sortedByDistance");

  // Auto-open the nearest curated route card
  let bestRoute = null;
  let bestDist = Infinity;
  for (const r of curatedRoutes) {
    const d = computeRouteMinDistance(pos, r.temples);
    if (d < bestDist) {
      bestDist = d;
      bestRoute = r;
    }
  }
  if (bestRoute) state.openRouteIds.add(bestRoute.id);
  render();
}

async function handleNearMe() {
  const pos = await ensureUserLocation(false);
  if (!pos) return;
  state.mode = "near-me";
  state.selectedTirthankar = "all";
  state.searchQuery = "";
  setStatus(null);
  render();
}

function handleOpenTirthankar(triggerEl) {
  openTirthankarSheet({
    root: document.getElementById("sheet-root"),
    triggerEl,
    options: tirthankarOptions,
    totalTemples: validTemples.length,
    selectedValue: state.mode === "tirthankar" ? state.selectedTirthankar : "all",
    lang: state.lang,
    onSelect: value => {
      if (value === "all") {
        showAllRoutes();
        return;
      }
      state.selectedTirthankar = value;
      state.mode = "tirthankar";
      state.searchQuery = "";
      setStatus(null);
      render();
    }
  });
}

function renderEmptyState(container) {
  const box = el("div", "empty-state");
  box.append(el("p", "", tr(UI_TEXT.noResults, state.lang)));
  const resetBtn = el("button", "btn btn-primary", tr(UI_TEXT.resetFilters, state.lang));
  resetBtn.type = "button";
  resetBtn.addEventListener("click", () => {
    state.searchQuery = "";
    state.selectedTirthankar = "all";
    state.mode = "routes";
    render();
    const searchInput = document.getElementById("temple-search");
    if (searchInput) searchInput.focus();
  });
  box.append(resetBtn);
  container.replaceChildren(box);
}

function renderViewHeader(titleText) {
  const header = el("div", "view-header");
  header.append(el("h2", "view-title", titleText));
  const backBtn = el("button", "btn btn-quiet", tr(UI_TEXT.showAllRoutes, state.lang));
  backBtn.type = "button";
  backBtn.addEventListener("click", showAllRoutes);
  header.append(backBtn);
  return header;
}

function renderRoutesView(container) {
  const grid = el("div", "route-grid multi-col");
  const enriched = curatedRoutes.map((route, idx) => ({
    route,
    idx,
    minDist: state.userPos
      ? computeRouteMinDistance(state.userPos, route.temples)
      : null
  }));

  if (state.userPos) {
    enriched.sort((a, b) => a.minDist - b.minDist || a.idx - b.idx);
  }

  const cards = enriched.map((entry, sortedIdx) => {
    const auto = orientRouteForUser(state.userPos, entry.route.temples);
    const manuallyFlipped = state.flippedRouteIds.has(entry.route.id);
    const isReversed = manuallyFlipped ? !auto.reversed : auto.reversed;
    const orientedTemples = isReversed
      ? entry.route.temples.slice().reverse()
      : entry.route.temples.slice();

    const note =
      auto.reversed && !manuallyFlipped
        ? tr(UI_TEXT.reversedNote, state.lang)
        : "";

    const shortcut =
      entry.route.id === "R8"
        ? {
            stopA: "T38",
            stopB: "T39",
            imageSrc: "assets/route8-shortcut.png",
            alt: tr(UI_TEXT.route8ShortcutAlt, state.lang),
            caption: tr(UI_TEXT.route8ShortcutCaption, state.lang)
          }
        : null;

    return createRouteCard(
      {
        badge: String(entry.route.number).padStart(2, "0"),
        title: tr(entry.route.name, state.lang),
        rangeText: tr(entry.route.range, state.lang),
        temples: orientedTemples,
        travelMode: state.travelMode,
        isOpen: state.openRouteIds.has(entry.route.id),
        isNearest: Boolean(state.userPos) && sortedIdx === 0,
        minDistanceMeters: entry.minDist,
        note,
        shortcut,
        visitedIds: state.visitedIds,
        onToggleVisited: handleToggleVisited,
        onClearVisited: handleClearVisited,
        onCopyLink: () => copyShareLink(orientedTemples.map(t => t.id)),
        onFlipDirection: () => {
          if (state.flippedRouteIds.has(entry.route.id)) {
            state.flippedRouteIds.delete(entry.route.id);
          } else {
            state.flippedRouteIds.add(entry.route.id);
          }
          renderContentOnly();
        },
        onToggleOpen: open => {
          if (open) state.openRouteIds.add(entry.route.id);
          else state.openRouteIds.delete(entry.route.id);
        }
      },
      state.lang
    );
  });

  grid.append(...cards);
  container.replaceChildren(grid);
}

function renderSearchView(container) {
  const matches = validTemples
    .filter(t => matchTemple(t, state.searchQuery))
    .map(decorateStopRouteLabel);

  if (matches.length === 0) {
    renderEmptyState(container);
    return;
  }

  const word =
    matches.length === 1
      ? tr(UI_TEXT.derasarWord, state.lang)
      : tr(UI_TEXT.derasarsWord, state.lang);
  const header = renderViewHeader(`${tr(UI_TEXT.searchResultsTitle, state.lang)} · ${matches.length} ${word}`);

  const card = createRouteCard(
    {
      title: `"${state.searchQuery.trim()}"`,
      temples: matches,
      travelMode: state.travelMode,
      isOpen: true,
      visitedIds: state.visitedIds,
      showRouteBadgeOnStops: true,
      onToggleVisited: handleToggleVisited,
      onClearVisited: handleClearVisited,
      onCopyLink: () => copyShareLink(matches.map(t => t.id))
    },
    state.lang
  );
  container.replaceChildren(header, card);
}

function renderNearMeView(container) {
  const temples = pickNearestTemples(
    state.userPos,
    validTemples,
    CONFIG.NEAREST_COUNT
  ).map(decorateStopRouteLabel);
  const minDist = computeRouteMinDistance(state.userPos, temples);
  const header = renderViewHeader(`${tr(UI_TEXT.nearMeTitle, state.lang)} · ${temples.length} ${tr(UI_TEXT.derasarsWord, state.lang)}`);
  const card = createRouteCard(
    {
      title: tr(UI_TEXT.nearMeTitle, state.lang),
      temples,
      travelMode: state.travelMode,
      isOpen: true,
      isNearest: true,
      minDistanceMeters: minDist,
      note: tr(UI_TEXT.nearMeSubtitle, state.lang),
      visitedIds: state.visitedIds,
      showRouteBadgeOnStops: true,
      onToggleVisited: handleToggleVisited,
      onClearVisited: handleClearVisited,
      onCopyLink: () => copyShareLink(temples.map(t => t.id))
    },
    state.lang
  );
  container.replaceChildren(header, card);
}

function renderTirthankarView(container) {
  const info = TIRTHANKAR_BY_ID.get(state.selectedTirthankar);
  const matching = validTemples
    .filter(t => String(t.tirthankar) === state.selectedTirthankar)
    .map(decorateStopRouteLabel);

  const temples = state.userPos
    ? orderNearestPath(state.userPos, matching)
    : matching;
  const minDist = state.userPos
    ? computeRouteMinDistance(state.userPos, temples)
    : null;

  const titleName = info ? tr(info.name, state.lang) : state.selectedTirthankar;
  const word =
    temples.length === 1
      ? tr(UI_TEXT.derasarWord, state.lang)
      : tr(UI_TEXT.derasarsWord, state.lang);
  const header = renderViewHeader(`${titleName} · ${temples.length} ${word}`);

  const extraActions = state.userPos
    ? []
    : [
        {
          label: tr(UI_TEXT.sortNearestFirst, state.lang),
          disabled: state.isLocating,
          onClick: async () => {
            await ensureUserLocation(false);
          }
        }
      ];

  const card = createRouteCard(
    {
      title: titleName,
      temples,
      travelMode: state.travelMode,
      isOpen: true,
      minDistanceMeters: minDist,
      note: state.userPos ? tr(UI_TEXT.nearMeSubtitle, state.lang) : "",
      visitedIds: state.visitedIds,
      showRouteBadgeOnStops: true,
      onToggleVisited: handleToggleVisited,
      onClearVisited: handleClearVisited,
      onCopyLink: () => copyShareLink(temples.map(t => t.id)),
      extraActions
    },
    state.lang
  );
  container.replaceChildren(header, card);
}

function renderCustomRouteView(container) {
  const selectedTemples = state.customOrderIds
    .map(id => byId.get(id))
    .filter(Boolean)
    .map(decorateStopRouteLabel);

  if (selectedTemples.length === 0) {
    state.mode = "custom-pick";
    render();
    return;
  }

  const ordered =
    state.sortCustomNearest && state.userPos
      ? orderNearestPath(state.userPos, selectedTemples)
      : selectedTemples;

  const titleText = tr(
    state.isSharedRoute ? UI_TEXT.sharedRouteTitle : UI_TEXT.customRouteTitle,
    state.lang
  );
  const word =
    ordered.length === 1
      ? tr(UI_TEXT.derasarWord, state.lang)
      : tr(UI_TEXT.derasarsWord, state.lang);
  const header = renderViewHeader(`${titleText} · ${ordered.length} ${word}`);

  const extraActions = [
    {
      label: tr(UI_TEXT.editSelection, state.lang),
      onClick: () => {
        state.mode = "custom-pick";
        setStatus(null);
        render();
      }
    }
  ];

  if (!state.sortCustomNearest) {
    extraActions.unshift({
      label: tr(UI_TEXT.sortNearestFirst, state.lang),
      disabled: state.isLocating,
      onClick: async () => {
        const pos = await ensureUserLocation(false);
        if (!pos) return;
        state.sortCustomNearest = true;
        state.customOrderIds = orderNearestPath(pos, selectedTemples).map(t => t.id);
        syncUrlSelection(state.customOrderIds, state.lang);
        render();
      }
    });
  }

  const card = createRouteCard(
    {
      title: titleText,
      temples: ordered,
      travelMode: state.travelMode,
      isOpen: true,
      minDistanceMeters: state.userPos
        ? computeRouteMinDistance(state.userPos, ordered)
        : null,
      visitedIds: state.visitedIds,
      showRouteBadgeOnStops: true,
      onToggleVisited: handleToggleVisited,
      onClearVisited: handleClearVisited,
      onCopyLink: () => copyShareLink(ordered.map(t => t.id)),
      extraActions
    },
    state.lang
  );
  container.replaceChildren(header, card);
}

function renderFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) return;
  const lang = state.lang;

  const about = el("p", "", tr(UI_TEXT.footerAbout, lang));

  const linksRow = el("div", "footer-links");
  linksRow.append(el("span", "", `${tr(UI_TEXT.reportCorrection, lang)}:`));
  for (const email of CONFIG.CORRECTION_EMAILS) {
    const a = el("a", "", email);
    a.href = `mailto:${email}?subject=${encodeURIComponent("Borivali Derasar Yatra — Correction")}`;
    linksRow.append(a);
  }

  const closing = el("p", "footer-closing", tr(UI_TEXT.footerClosing, lang));
  footer.replaceChildren(about, linksRow, closing);
}

function renderContentOnly() {
  const routesEl = document.getElementById("routes");
  const stickyRoot = getStickyRoot();

  if (state.mode !== "custom-pick") {
    stickyRoot.replaceChildren();
  }

  if (state.isLocating) {
    const skel = el("div", "skeleton-card");
    skel.setAttribute("aria-hidden", "true");
    skel.append(el("div", "skeleton-line short"), el("div", "skeleton-line"));
    routesEl.replaceChildren(skel);
    return;
  }

  if (state.mode === "custom-pick") {
    renderCustomBuilder({
      container: routesEl,
      stickyRoot,
      curatedRoutes,
      pickedIds: state.pickedIds,
      pickerQuery: state.pickerQuery,
      lang: state.lang,
      matchTemple,
      handlers: {
        onToggleTemple: (id, checked) => {
          if (checked) state.pickedIds.add(id);
          else state.pickedIds.delete(id);
        },
        onPickerSearch: q => {
          state.pickerQuery = q;
        },
        onClearSelection: () => {
          state.pickedIds.clear();
          state.customOrderIds = [];
          state.sortCustomNearest = false;
          syncUrlSelection([], state.lang);
          renderContentOnly();
        },
        onBuildRoute: () => {
          state.customOrderIds = validTemples
            .filter(t => state.pickedIds.has(t.id))
            .map(t => t.id);
          state.isSharedRoute = false;
          state.sortCustomNearest = false;
          state.mode = "custom-route";
          syncUrlSelection(state.customOrderIds, state.lang);
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
        onShowAllRoutes: showAllRoutes
      }
    });
  } else if (state.searchQuery.trim().length > 0) {
    renderSearchView(routesEl);
  } else if (state.mode === "near-me" && state.userPos) {
    renderNearMeView(routesEl);
  } else if (state.mode === "tirthankar") {
    renderTirthankarView(routesEl);
  } else if (state.mode === "custom-route") {
    renderCustomRouteView(routesEl);
  } else {
    renderRoutesView(routesEl);
  }
}

function render() {
  const lang = state.lang;
  document.documentElement.lang = lang;
  document.title = tr(UI_TEXT.title, lang);
  document.getElementById("title").textContent = tr(UI_TEXT.title, lang);
  document.getElementById("subtitle").textContent = tr(UI_TEXT.subtitle, lang);

  document.querySelectorAll("[data-lang]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  });
  updateLangIndicator();

  const selectedInfo =
    state.mode === "tirthankar"
      ? TIRTHANKAR_BY_ID.get(state.selectedTirthankar)
      : null;

  renderControls(
    document.getElementById("controls"),
    {
      ...state,
      status: state.status
        ? { text: tr(UI_TEXT[state.status.key], lang), isError: state.status.isError }
        : null
    },
    selectedInfo ? tr(selectedInfo.name, lang) : "",
    {
      onFindNearest: handleFindNearest,
      onNearMe: handleNearMe,
      onTravelMode: mode => {
        state.travelMode = mode;
        render();
      },
      onSearchInput: q => {
        state.searchQuery = q;
        renderContentOnly();
      },
      onOpenTirthankar: handleOpenTirthankar,
      onTogglePickMode: () => {
        if (state.mode === "custom-pick" || state.mode === "custom-route") {
          showAllRoutes();
        } else {
          state.mode = "custom-pick";
          state.searchQuery = "";
          state.selectedTirthankar = "all";
          setStatus(null);
          render();
        }
      }
    }
  );

  renderContentOnly();
  renderFooter();
}

document.querySelectorAll("[data-lang]").forEach(button => {
  button.addEventListener("click", () => {
    state.lang = button.dataset.lang;
    saveLang(state.lang);
    if (state.mode === "custom-route") {
      syncUrlSelection(state.customOrderIds, state.lang);
    }
    render();
  });
});

// Register lightweight offline service worker when supported over HTTP/HTTPS.
if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {
      // Ignore SW registration failure on unsupported local origins.
    });
  });
}

render();
