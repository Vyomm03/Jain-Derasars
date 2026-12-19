import { UI_TEXT } from "../data/i18n.js";
import { el, tr } from "./dom.js";
import { closeIcon } from "./icons.js";

/**
 * Origin-aware filter menu (desktop >= 768px) / bottom sheet (mobile < 768px)
 * for selecting a Tirthankar. Dismisses on backdrop click, Escape, or selection,
 * and restores focus to the trigger element.
 */
export function openTirthankarSheet({
  root,
  triggerEl,
  options,
  totalTemples,
  selectedValue,
  lang,
  onSelect
}) {
  const backdrop = el("div", "sheet-backdrop");
  const sheet = el("div", "filter-sheet");
  sheet.setAttribute("role", "dialog");
  sheet.setAttribute("aria-modal", "true");
  sheet.setAttribute("aria-label", tr(UI_TEXT.tirthankarSheetTitle, lang));

  const isDesktop = window.matchMedia("(min-width: 768px)").matches;
  if (isDesktop && triggerEl) {
    const rect = triggerEl.getBoundingClientRect();
    const sheetW = 340;
    const left = Math.max(12, Math.min(rect.right - sheetW, window.innerWidth - sheetW - 12));
    const top = Math.min(rect.bottom + 8, window.innerHeight - 360);
    sheet.style.left = `${left}px`;
    sheet.style.top = `${Math.max(12, top)}px`;
    sheet.style.transformOrigin = `${Math.max(24, rect.right - left - 24)}px top`;
  }

  const handle = el("div", "sheet-handle");
  handle.setAttribute("aria-hidden", "true");

  const header = el("div", "sheet-header");
  const title = el("h2", "sheet-title", tr(UI_TEXT.tirthankarSheetTitle, lang));
  const closeBtn = el("button", "btn btn-quiet");
  closeBtn.type = "button";
  closeBtn.setAttribute("aria-label", tr(UI_TEXT.close, lang));
  closeBtn.append(closeIcon("icon"));
  header.append(title, closeBtn);

  const list = el("ul", "sheet-list");
  list.setAttribute("role", "listbox");

  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    document.removeEventListener("keydown", onKeyDown);
    backdrop.classList.remove("open");
    sheet.classList.remove("open");
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 40 : 260;
    setTimeout(() => {
      root.replaceChildren();
      if (triggerEl && typeof triggerEl.focus === "function") triggerEl.focus();
    }, delay);
  };

  const onKeyDown = e => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  };

  const addOption = (value, label, count) => {
    const li = el("li");
    const btn = el("button", "sheet-option");
    btn.type = "button";
    btn.setAttribute("role", "option");
    btn.setAttribute("aria-selected", String(selectedValue === String(value)));
    btn.append(
      el("span", "", label),
      el("span", "sheet-count", String(count))
    );
    btn.addEventListener("click", () => {
      onSelect(String(value));
      close();
    });
    li.append(btn);
    list.append(li);
  };

  addOption("all", tr(UI_TEXT.allTirthankars, lang), totalTemples);
  for (const item of options) {
    addOption(item.id, tr(item.name, lang), item.count);
  }

  backdrop.addEventListener("click", close);
  closeBtn.addEventListener("click", close);
  document.addEventListener("keydown", onKeyDown);

  sheet.append(handle, header, list);
  root.replaceChildren(backdrop, sheet);

  requestAnimationFrame(() => {
    backdrop.classList.add("open");
    sheet.classList.add("open");
    const active = list.querySelector('[aria-selected="true"]') || list.querySelector("button");
    if (active) active.focus();
  });
}
