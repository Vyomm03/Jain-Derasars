import { CONFIG } from "./data/config.js";
import { UI_TEXT } from "./data/i18n.js";
import { ROUTES } from "./data/routes.js";
import { TEMPLES } from "./data/temples.js";
import { TIRTHANKAR_BY_ID, TIRTHANKARS } from "./data/tirthankars.js";
import {
  computeRouteMinDistance,
  getUserLocation,
  orderNearestPath,
  pickNearestTemples
} from "./lib/geo.js";
import {
  buildShareUrl,
  decodeSelectionFromSearch,
  syncUrlSelection
} from "./lib/share.js";
import { renderControls } from "./ui/controls.js";
import { renderCustomBuilder } from "./ui/customBuilder.js";
import { el, isValidTemple, tr } from "./ui/dom.js";
import { createRouteCard } from "./ui/routeCard.js";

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

// Resolve curated routes once so warnings are not repeated.
const curatedRoutes = ROUTES.map(route => ({
  id: route.id,
  name: route.name,
  temples: (route.stops || []).reduce((list, id) => {
    const temple = byId.get(id);
    if (temple) list.push(temple);
    else console.warn("Missing or malformed temple skipped: " + id);
    return list;
  }, [])
}));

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

const initialSharedIds = decodeSelectionFromSearch(window.location.search, byId);

const state = {
  lang: "en",
  mode: initialSharedIds.length > 0 ? "custom-route" : "routes", // "routes" | "near-me" | "tirthankar" | "custom-pick" | "custom-route"
  userPos: null,
  isLocating: false,
  selectedTirthankar: "all",
  pickedIds: new Set(initialSharedIds),
  customOrderIds: initialSharedIds,
  isSharedRoute: initialSharedIds.length > 0,
  sortCustomNearest: false,
  openRouteIds: new Set(),
  status: null, // { key, isError }
  totalTemples: validTemples.length
};

function setStatus(key, isError = false) {
  state.status = key ? { key, isError } : null;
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
    const key =
      err && UI_TEXT[err.message] ? err.message : "geoUnavailable";
    setStatus(key, true);
    return null;
  } finally {
    state.isLocating = false;
    render();
  }
}

function showAllRoutes() {
  state.mode = "routes";
  state.selectedTirthankar = "all";
  state.isSharedRoute = false;
  setStatus(state.userPos ? "sortedByDistance" : null);
  syncUrlSelection([]);
  render();
}

async function handleFindNearest() {
  const pos = await ensureUserLocation(true);
  if (!pos) return;
  state.mode = "routes";
  state.selectedTirthankar = "all";
  setStatus("sortedByDistance");
  render();
}

async function handleNearMe() {
  const pos = await ensureUserLocation(false);
  if (!pos) return;
  state.mode = "near-me";
  state.selectedTirthankar = "all";
  setStatus(null);
  render();
}

function handleSelectTirthankar(value) {
  if (value === "all") {
    showAllRoutes();
    return;
  }
  state.selectedTirthankar = value;
  state.mode = "tirthankar";
  setStatus(null);
  render();
}

function handleTogglePickMode() {
  if (state.mode === "custom-pick" || state.mode === "custom-route") {
    showAllRoutes();
  } else {
    state.mode = "custom-pick";
    state.selectedTirthankar = "all";
    setStatus(null);
    render();
  }
}

async function handleCopyCustomLink() {
  const url = buildShareUrl(state.customOrderIds, window.location);
  syncUrlSelection(state.customOrderIds);

  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("linkCopied");
      render();
      return;
    } catch {
      // Fall back to address-bar update notice when clipboard is blocked.
    }
  }
  setStatus("copyFallback");
  render();
}

function renderBackButton(container) {
  const wrap = el("div", "below-actions");
  const btn = el("button", "btn", tr(UI_TEXT.showAllRoutes, state.lang));
  btn.type = "button";
  btn.addEventListener("click", showAllRoutes);
  wrap.append(btn);
  container.append(wrap);
}

function renderRoutesView(container) {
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

  const cards = enriched.map((entry, sortedIdx) =>
    createRouteCard(
      {
        title: tr(entry.route.name, state.lang),
        temples: entry.route.temples,
        isOpen: state.openRouteIds.has(entry.route.id),
        isNearest: Boolean(state.userPos) && sortedIdx === 0,
        minDistanceMeters: entry.minDist,
        onToggle: open => {
          if (open) state.openRouteIds.add(entry.route.id);
          else state.openRouteIds.delete(entry.route.id);
        }
      },
      state.lang
    )
  );

  container.replaceChildren(...cards);
}

function renderNearMeView(container) {
  const temples = pickNearestTemples(
    state.userPos,
    validTemples,
    CONFIG.NEAREST_COUNT
  );
  const minDist = computeRouteMinDistance(state.userPos, temples);
  const card = createRouteCard(
    {
      title: tr(UI_TEXT.nearMeTitle, state.lang),
      temples,
      isOpen: true,
      isNearest: true,
      minDistanceMeters: minDist,
      subtitleNote: tr(UI_TEXT.nearMeSubtitle, state.lang)
    },
    state.lang
  );
  container.replaceChildren(card);
  renderBackButton(container);
}

function renderTirthankarView(container) {
  const info = TIRTHANKAR_BY_ID.get(state.selectedTirthankar);
  const matching = validTemples.filter(
    t => String(t.tirthankar) === state.selectedTirthankar
  );
  const temples = state.userPos
    ? orderNearestPath(state.userPos, matching)
    : matching;
  const minDist = state.userPos
    ? computeRouteMinDistance(state.userPos, temples)
    : null;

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
      title: info ? tr(info.name, state.lang) : state.selectedTirthankar,
      temples,
      isOpen: true,
      minDistanceMeters: minDist,
      subtitleNote: state.userPos ? tr(UI_TEXT.nearMeSubtitle, state.lang) : "",
      extraActions
    },
    state.lang
  );
  container.replaceChildren(card);
  renderBackButton(container);
}

function renderCustomRouteView(container) {
  const selectedTemples = state.customOrderIds
    .map(id => byId.get(id))
    .filter(Boolean);

  if (selectedTemples.length === 0) {
    state.mode = "custom-pick";
    render();
    return;
  }

  const ordered =
    state.sortCustomNearest && state.userPos
      ? orderNearestPath(state.userPos, selectedTemples)
      : selectedTemples;

  const extraActions = [
    {
      label: tr(UI_TEXT.copyLink, state.lang),
      onClick: handleCopyCustomLink
    },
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
        syncUrlSelection(state.customOrderIds);
        render();
      }
    });
  }

  const card = createRouteCard(
    {
      title: tr(
        state.isSharedRoute ? UI_TEXT.sharedRouteTitle : UI_TEXT.customRouteTitle,
        state.lang
      ),
      temples: ordered,
      isOpen: true,
      minDistanceMeters: state.userPos
        ? computeRouteMinDistance(state.userPos, ordered)
        : null,
      extraActions
    },
    state.lang
  );
  container.replaceChildren(card);
  renderBackButton(container);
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

  const controlsEl = document.getElementById("controls");
  renderControls(
    controlsEl,
    {
      ...state,
      status: state.status
        ? { text: tr(UI_TEXT[state.status.key], lang), isError: state.status.isError }
        : null
    },
    tirthankarOptions,
    {
      onFindNearest: handleFindNearest,
      onNearMe: handleNearMe,
      onSelectTirthankar: handleSelectTirthankar,
      onTogglePickMode: handleTogglePickMode
    }
  );

  const routesEl = document.getElementById("routes");
  if (state.mode === "near-me" && state.userPos) {
    renderNearMeView(routesEl);
  } else if (state.mode === "tirthankar") {
    renderTirthankarView(routesEl);
  } else if (state.mode === "custom-pick") {
    renderCustomBuilder(routesEl, validTemples, state.pickedIds, lang, {
      onToggleTemple: (id, checked) => {
        if (checked) state.pickedIds.add(id);
        else state.pickedIds.delete(id);
      },
      onClearSelection: () => {
        state.pickedIds.clear();
        state.customOrderIds = [];
        state.sortCustomNearest = false;
        syncUrlSelection([]);
        render();
      },
      onBuildRoute: () => {
        state.customOrderIds = validTemples
          .filter(t => state.pickedIds.has(t.id))
          .map(t => t.id);
        state.isSharedRoute = false;
        state.sortCustomNearest = false;
        state.mode = "custom-route";
        syncUrlSelection(state.customOrderIds);
        render();
      },
      onShowAllRoutes: showAllRoutes
    });
  } else if (state.mode === "custom-route") {
    renderCustomRouteView(routesEl);
  } else {
    renderRoutesView(routesEl);
  }
}

document.querySelectorAll("[data-lang]").forEach(button => {
  button.addEventListener("click", () => {
    state.lang = button.dataset.lang;
    render();
  });
});

render();
