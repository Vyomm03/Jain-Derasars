import { UI_TEXT } from "../data/i18n.js";
import { el, tr } from "./dom.js";

/**
 * Renders the compact action controls above #routes.
 */
export function renderControls(container, state, tirthankarOptions, handlers) {
  const { lang, mode, userPos, isLocating, selectedTirthankar, status } = state;

  const row1 = el("div", "control-row");
  const nearestBtnLabel = isLocating
    ? tr(UI_TEXT.locating, lang)
    : userPos
      ? tr(UI_TEXT.refreshLocation, lang)
      : tr(UI_TEXT.findNearest, lang);

  const nearestBtn = el("button", "btn btn-outline-accent", nearestBtnLabel);
  nearestBtn.type = "button";
  nearestBtn.disabled = isLocating;
  if (isLocating) nearestBtn.setAttribute("aria-busy", "true");
  nearestBtn.addEventListener("click", handlers.onFindNearest);

  const nearMeBtn = el("button", "btn", tr(UI_TEXT.nearMeBtn, lang));
  nearMeBtn.type = "button";
  nearMeBtn.disabled = isLocating;
  nearMeBtn.setAttribute("aria-pressed", String(mode === "near-me"));
  nearMeBtn.addEventListener("click", handlers.onNearMe);

  row1.append(nearestBtn, nearMeBtn);

  const row2 = el("div", "control-row");
  const selectWrap = el("div", "select-wrap");
  const selectId = "tirthankar-filter";
  const selectLabel = el("label", "sr-only", tr(UI_TEXT.tirthankarLabel, lang));
  selectLabel.htmlFor = selectId;

  const select = el("select", "control-select");
  select.id = selectId;

  const allOpt = el(
    "option",
    "",
    `${tr(UI_TEXT.allTirthankars, lang)} (${state.totalTemples})`
  );
  allOpt.value = "all";
  select.append(allOpt);

  for (const item of tirthankarOptions) {
    const opt = el("option", "", `${tr(item.name, lang)} (${item.count})`);
    opt.value = String(item.id);
    select.append(opt);
  }
  select.value = mode === "tirthankar" ? selectedTirthankar : "all";
  select.addEventListener("change", () => handlers.onSelectTirthankar(select.value));

  const chevron = el("span", "chevron");
  chevron.setAttribute("aria-hidden", "true");
  selectWrap.append(selectLabel, select, chevron);

  const isCustomMode = mode === "custom-pick" || mode === "custom-route";
  const pickBtn = el("button", "btn", tr(UI_TEXT.pickYourOwn, lang));
  pickBtn.type = "button";
  pickBtn.setAttribute("aria-pressed", String(isCustomMode));
  pickBtn.addEventListener("click", handlers.onTogglePickMode);

  row2.append(selectWrap, pickBtn);

  const statusLine = el(
    "p",
    status && status.isError ? "status-line status-error" : "status-line",
    status ? status.text : ""
  );
  statusLine.setAttribute("aria-live", "polite");

  container.replaceChildren(row1, row2, statusLine);
}
