# Implementation Roadmap — Borivali Derasar Yatra

This roadmap breaks down the transition from the single-file prototype ([index.html](file:///e:/Jainism/Borivali%20Derasars/index.html)) and the updated spreadsheet ([Borivali Derasars List updated.xlsx](file:///e:/Jainism/Borivali%20Derasars/Borivali%20Derasars%20List%20updated.xlsx)) into a modular, maintainable static web app implementing all four requested features within your minimalist design and accessibility rules.

---

## Current State & Data Audit

Before writing feature code, two gaps between the current prototype and the spreadsheet must be closed:

1. **Spreadsheet vs. Placeholder Data**:
   - `index.html` currently holds 40 placeholder temples (`T01`–`T40`, 5 per route, dummy coordinates `19.0000, 72.0000`).
   - `Borivali Derasars List updated.xlsx` (sheet `Borivali Jain Derasars List`) contains **39 real temples** across **8 named routes** with uneven counts:
     - **Route 1** (5): Chandavarkar - Punjabi Lane - Mandpeshwar - Dahisar (`#1`–`#5`)
     - **Route 2** (6): Maa Elanza - Royal Complex - Tristutik-Yogi Nagar - Devki Nagar (`#6`–`#11`)
     - **Route 3** (5): Jambli Gali - Soni Wadi - TPS Road - Satra Park - Kastur Park (`#12`–`#16`)
     - **Route 4** (5): Sumer Nagar - Gitarth Ganga - Geetanjali - Saibaba Nagar - Dev Nagar (`#17`–`#21`)
     - **Route 5** (5): Green Ridge Tower - Chikuwadi - Satya Nagar (`#22`–`#26`)
     - **Route 6** (2): Gorai - MHB colony (`#27`–`#28`)
     - **Route 7** (7): Daulat Nagar - Carter Road (`#29`–`#35`)
     - **Route 8** (4): Kulup Wadi (National Park) - Nancy Cottage - Premji Nagar - Ratan Nagar (`#36`–`#39`)
   - The Excel sheet currently has **English** text only; `index.html` supports `en`, `hi`, and `gu`. The existing `tr()` fallback (`obj[lang] || obj.en`) handles untranslated fields gracefully until `hi`/`gu` translations are added.

2. **Mulnayak / Tirthankar Data Edge Cases Found in Excel**:
   - **Spelling variations** for the same Tirthankar exist across rows (e.g., `Adeshwar Bhagwan` / `Aadeshwar Bhagwan` / `Adheshwar Bhagwan`; `Munisuvrat Bhagwan` / `Munisuvrat Swami`; `Mahavirswami Bhagwan` / `Mahavir Swami`; `Shankeshwar Parshwanath` / `Shankheswar Parshvanath` / `Chintamani Parshwanath` / `Uhassagaram  Parshvanath`; `Sheetalnath Bhawan`).
   - **Non-24 Tirthankar entry**: Temple `#28` (*Shree Premvardhak Shwetamber Murtipujak Jain Sangh*, Old MHB Colony) has Mulnayak `Simandar Swami` (Simandhar Swami, a *Viharman* Tirthankar, not numbered `1`–`24` in the current Chauvisi). Filtering must account for this explicitly so `#28` is taggable and filterable.

---

## Target Modular File Structure

No bundler or build tool is needed for Netlify or GitHub Pages. Native ES Modules (`<script type="module">`) keep everything clean, zero-dependency, and easy to edit.

```text
/
├── index.html                  # Minimal semantic shell + control slots
├── css/
│   └── styles.css              # Design tokens (light/dark), layout, 44px tap targets
├── js/
│   ├── main.js                 # App state, event wiring, URL-hash sync, render orchestration
│   ├── data/
│   │   ├── config.js           # TRAVEL_MODE, limits (MAX_MAPS_STOPS = 10, NEAREST_COUNT = 5)
│   │   ├── tirthankars.js      # Canonical Tirthankar catalog (1..24 + "simandhar", en/hi/gu names)
│   │   ├── temples.js          # 39 temples (id, lat, lng, shikharbandi, tirthankar, derasar, mulnayak, area)
│   │   ├── routes.js           # 8 curated routes (id, name {en,hi,gu}, stops: [...])
│   │   └── i18n.js             # UI_TEXT dictionary (en, hi, gu) for all existing + new strings
│   ├── lib/
│   │   ├── geo.js              # Geolocation wrapper, Haversine distance, path ordering (NN + 2-opt)
│   │   ├── maps.js             # Google Maps URL builder + stop-limit chunking/guard
│   │   └── share.js            # Encode/decode custom route temple IDs in URL query/hash
│   └── ui/
│       ├── dom.js              # el(), accessible status announcer, tr() helper
│       ├── controls.js         # Nearest button, 5-near-me trigger, Tirthankar select, Pick-your-own toggle
│       ├── routeCard.js        # Reusable <details> route card (with optional distance badge)
│       └── customBuilder.js    # Checklist + sticky-free minimalist "Build my route" & "Copy link" panel
└── scripts/
    └── import_excel.py         # Optional maintainer script to regenerate temples.js/routes.js from .xlsx
```

> [!NOTE]
> **Local development note**: Browsers block `<script type="module">` over `file://` URLs due to CORS. When testing locally before pushing to Netlify/GitHub Pages, serve the folder with `python -m http.server` or VS Code Live Server.

---

## UI & Minimalist Design Architecture

To add all four capabilities while strictly keeping **no banners, no footers, no extra sections, no icons (only the CSS chevron), and no images**:

- **Layout flow inside `<main class="wrap">` (`max-width: 480px`)**:
  1. `.langs` — Existing `English | हिन्दी | ગુજરાતી` switcher (`min-height: 44px`).
  2. `h1` & `.subtitle` — Title and short instruction.
  3. **`.controls` (compact action cluster, directly above `#routes`)**:
     - **Primary row**: `"Find nearest route"` button (`min-height: 48px`, subtle bordered card button or accent outline, full-width on mobile). Once location is resolved, its label can update to `"Refresh location"` or show a subtle muted line of status text (e.g., `"Sorted by distance from you"` via `aria-live="polite"`).
     - **Secondary row (clean 2-column / stacked controls, all `>= 44px` tall, `16px` font)**:
       - `<select>` for **Tirthankar filter** (`All Tirthankars (39)` + populated Tirthankars with counts, e.g., `1. Rishabhdev / Adinath (8)`).
       - Mode / Quick actions: `"5 nearest temples"` button (opens/generates a single dynamic `<details>` card at the top of `#routes`) and `"Pick your own"` toggle button (`aria-pressed="false"`).
  4. **`#routes` container**:
     - Renders either the 8 curated route `<details>` cards (sorted by distance when location is active, with the closest marked cleanly via text like `"Nearest · ~450 m"` inside `.route-count`), OR the single dynamic `"5 nearest temples"` / `"Filtered by [Tirthankar]"` `<details>` card, OR the `"Pick your own"` checklist inside the same card pattern.
- **Visual Rules Enforcement**:
  - **Colors**: Keep exact existing tokens (`--bg: #faf9f7`, `--card: #ffffff`, `--text: #1f1c1a`, `--muted: #655e59`, `--border: #e6e1dc`, `--accent: #7b2d3a`, `--on-accent: #ffffff`, plus the dark mode overrides under `@media (prefers-color-scheme: dark)`).
  - **Typography & Tap Targets**: Keep `font-size: 16px` on `body`, `button`, `select`, and `input` (prevents iOS Safari auto-zoom on `<select>` focus). Ensure every button, `<select>`, `<summary>`, and `<label>` wrapping a checkbox is at least `44px` tall with generous padding.
  - **Contrast**: Check `--accent` on `--bg` and `--on-accent` on `--accent` in both light and dark modes (current `#7b2d3a` on `#ffffff` is ~9.7:1; `#e9a3ac` on `#1f1c1b` is ~8.4:1 — both pass WCAG AAA).

---

## Phased Implementation Roadmap

### Phase 0 — Modular Split & Real Data Migration (Foundation)
**Goal**: Split `index.html` into clean HTML/CSS/JS modules with zero behavior regression, and load the 39 real temples from `Borivali Derasars List updated.xlsx`.

1. **Extract CSS & JS**:
   - Move `<style>` to `css/styles.css`.
   - Split JS into `js/data/*`, `js/lib/*`, `js/ui/*`, and `js/main.js`.
   - Update `index.html` to load `css/styles.css` and `<script type="module" src="js/main.js"></script>`.
2. **Migrate Real Temple & Route Data**:
   - Populate `js/data/temples.js` with the 39 temples (`T01`–`T39`) preserving exact IDs, coordinates (`lat`, `lng`), `shikharbandi` boolean, `derasar`, `mulnayak`, and `area`.
   - Populate `js/data/routes.js` with the 8 real route names and ordered `stops` arrays (`5, 6, 5, 5, 5, 2, 7, 4` stops).
   - Keep `hi` and `gu` translation slots ready (defaulting gracefully via `tr()` until translated).
   - Optionally add `scripts/import_excel.py` to parse `Borivali Derasars List updated.xlsx` deterministically so future spreadsheet updates don't require manual JS editing.
3. **Verification**:
   - Verify all 8 routes render identically to the current design in light & dark mode, across `en`/`hi`/`gu`, and every `"Start navigation"` link opens Google Maps with valid coordinates.

---

### Phase 1 — Nearest Route (Low Effort, High Benefit)
**Goal**: Let visitors tap `"Find nearest route"` to sort the 8 curated routes by proximity to their current phone location, running 100% client-side.

1. **Geolocation & Distance Module (`js/lib/geo.js`)**:
   - Implement `getUserLocation()` wrapping `navigator.geolocation.getCurrentPosition` in a Promise with sensible options: `{ enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }`.
   - Implement `haversineMeters(a, b)` to compute great-circle distance in meters between `{ lat, lng }` pairs.
   - Determine how a route's distance is measured:
     - **Recommended**: Minimum distance to *any* temple on the route (`min(dist(user, stop))`) — or distance to the route's **first stop** (`dist(user, route.stops[0])`)?
     - *Recommendation*: Use **minimum distance to any temple on the route** to find the closest route overall, and display `"~350 m away"` (or `"Nearest · ~350 m"`) in `.route-count`. Optionally note which stop is closest if they want to join mid-route, while preserving the curated stop order in Google Maps.
2. **UI & Error States (`js/ui/controls.js`, `js/ui/routeCard.js`)**:
   - Button states: idle (`"Find nearest route"`), loading (`"Locating…"` with `disabled` / `aria-busy="true"`), success (sorts `#routes` closest-first, appends distance to `.route-count`, highlights the top card subtly with a `border-color: var(--accent)` rule, and keeps the top card collapsed or optionally expands it).
   - Graceful errors via a polite `aria-live="polite"` status text (no popup alerts, no banners):
     - Permission denied → `"Location permission denied. Enable location in browser settings."`
     - Timeout / unavailable → `"Could not detect location. Try again outdoors or check GPS."`
     - Non-HTTPS / unsupported → `"Location requires HTTPS."`
3. **Privacy & Hosting**:
   - Zero storage (`localStorage` not needed for coordinates; held in memory only for the session). Works out of the box on Netlify and GitHub Pages HTTPS.

---

### Phase 2 — Custom "5 Temples Near Me" Route (Low–Medium Effort)
**Goal**: Dynamically assemble a 5-temple route from the 5 closest temples across all 39 derasars, ordered sensibly into a single Google Maps navigation link.

1. **Selection & Path Ordering (`js/lib/geo.js`)**:
   - Reuse `getUserLocation()` (if location was already fetched in Phase 1, reuse the cached session coordinates with an option to refresh).
   - Sort all 39 valid temples by `haversineMeters(user, temple)` and take the **top 5**.
   - **Sensible Ordering (Why pure radial sort isn't enough)**:
     - Sorting strictly by distance from the user can zig-zag across Borivali East/West if temple #1 is 400 m East and temple #2 is 450 m West.
     - Implement **Nearest-Neighbor TSP anchored at the user's location**:
       1. Start `cursor = userLocation`.
       2. Pick the closest remaining temple among the 5 to `cursor`, append to `ordered`, set `cursor = picked`.
       3. Repeat until all 5 are ordered.
     - With 5 points, optionally run a tiny **2-opt pass** (keeping `userLocation` fixed as start) to guarantee zero crossing legs in `< 1 ms`.
2. **Google Maps Link (`js/lib/maps.js`)**:
   - Pass the 5 ordered temples to `mapsUrl(orderedTemples)`. Omit `origin=` so Google Maps starts turn-by-turn walking/driving directions from the user's live GPS position when they tap `"Start navigation"`.
3. **UI Integration**:
   - Trigger via a `"5 nearest temples"` button in `.controls` (or automatically generate a `"Nearest 5 temples near you"` card at the top when location is active).
   - Render using the exact same `routeCard()` component so there is zero new visual vocabulary — just a `<details>` card showing `"5 nearest temples"`, total stop count, `"Start navigation"` button, and the 5 numbered stops (plus optional distance from user per stop or in the subtitle).
   - Add a quick `"Back to all routes"` reset or keep it pinned above the 8 curated routes as a clear highlighted card.

---

### Phase 3 — Filter by Tirthankar (Low Code, Data-Entry Heavy)
**Goal**: Tag all 39 temples with a canonical Tirthankar identifier, provide an accessible `<select>` filter, and build a nearest-first route through the matching temples.

1. **Data Schema & Tagging (`js/data/tirthankars.js`, `js/data/temples.js`)**:
   - Add `tirthankar` field to every temple object:
     - Numeric `1`–`24` for the 24 Tirthankars (e.g., `1` = Rishabhdev / Adinath, `23` = Parshwanath, `24` = Mahavir).
     - String `"simandhar"` (or `0`) for Temple `#28` (*Simandar Swami*).
   - Normalize all spelling variants from the Excel sheet under canonical entries in `tirthankars.js` (while keeping the temple's exact `mulnayak` display string intact, e.g., `Chintamani Parshwanath` and `Shankheswar Parshvanath` both carry `tirthankar: 23`).
   - Summary of the 39 Excel temples to tag:
     - `1` Rishabhdev / Adinath (8), `3` Sambhavnath (3), `7` Suparshvanath (1), `9` Suvidhinath (2), `10` Shitalnath (1), `12` Vasupujya (2), `15` Dharmanath (1), `16` Shantinath (2), `17` Kunthunath (1), `18` Aranath (1), `20` Munisuvrat (7), `23` Parshwanath (5), `24` Mahavir (4), `"simandhar"` Simandhar Swami (1).
2. **Dropdown & Filtering UI (`js/ui/controls.js`)**:
   - Render a `<label class="sr-only">` + `<select>` (`min-height: 44px`, `font-size: 16px`, styled to match `--card` and `--border`, with the same CSS chevron or native select styling).
   - Populate the dropdown dynamically from `TEMPLES` so only Tirthankars with `>= 1` temple appear, sorted `1`–`24` then `"simandhar"`, showing count: e.g., `23. Parshwanath (5)`.
3. **Ordering & Google Maps Stop Limit (`js/lib/maps.js`)**:
   - When a Tirthankar is selected:
     - If user location is available, order matching temples using Nearest-Neighbor from user location (same helper as Phase 2).
     - If user location is *not* yet granted, either order by temple ID/route order and show a subtle inline `"Sort nearest first"` prompt/action, or request location on demand.
   - **Important Google Maps URL Limit**:
     - Google Maps URLs (`waypoints=...&destination=...`) reliably support up to **10 stops total** (9 waypoints + 1 destination) on mobile Maps apps.
     - Current max count for one Tirthankar is 8 (`Adinath`), which fits in 1 link! However, as the temple list grows beyond 10 per Tirthankar, `mapsUrl()` should chunk stops into `Leg 1 (Stops 1–10)`, `Leg 2 (Stops 11–20)`, etc., rendering multiple `"Start navigation (Part 1)"` links only when `temples.length > 10`.

---

### Phase 4 — Pick-Your-Own Shareable Route (Medium Effort)
**Goal**: Let users tick temples from the full list, order them into a route, launch Google Maps, and share the exact selection via a backend-free URL.

1. **Selection Mode UI (`js/ui/customBuilder.js`)**:
   - Entering `"Pick your own"` mode transforms the view cleanly without adding extra sections or banners:
     - Shows all 39 temples (optionally grouped by Route 1–8 or flat list with area/Mulnayak text, reusing existing `<dl>` typography).
     - Each temple row becomes a full-width `<label>` (`min-height: 48px`) containing a large, accessible `<input type="checkbox">` (at least `22x22px` visual box inside a `>= 44px` tap row, accent-colored via `accent-color: var(--accent)`).
     - Top action bar inside the mode shows:
       - Selected count (e.g., `"3 selected"` via `aria-live="polite"`).
       - `"Build my route"` primary button (disabled until `>= 1` temple is selected).
       - `"Clear"` secondary button (`>= 44px`).
2. **Route Generation & Ordering**:
   - Clicking `"Build my route"` transitions to a standard `<details open>` result card:
     - If user location is known (or user opts to use location), orders selected stops via Nearest-Neighbor from user location; otherwise keeps selection order (or offers simple move-up/move-down or nearest-from-first-stop ordering).
     - Generates the `"Start navigation"` Google Maps link (respecting the 10-stop chunking guard if >10 temples are ticked).
3. **Backend-Free URL Sharing (`js/lib/share.js`)**:
   - Encode selected temple IDs cleanly in the URL query or hash, e.g. `?route=T01,T05,T12,T19` (or `?r=1,5,12,19` using numeric indices for ultra-short WhatsApp-friendly links).
   - **On page load (`main.js`)**:
     - Parse `?r=...` (validate every ID against `byId`, ignore unknown/malformed IDs safely).
     - If valid IDs are present, automatically open the `"Shared custom route"` `<details open>` card at the top so anyone opening the WhatsApp/SMS link sees the route and `"Start navigation"` immediately, alongside a `"Edit selection"` button to tweak ticks and `"Show all routes"` to exit.
   - **Copy Share Link**:
     - Provide a `"Copy route link"` button (`min-height: 44px`) using `navigator.clipboard.writeText(url)` with inline text feedback (`"Link copied"` for 2.5s), falling back gracefully if clipboard permissions are blocked.

---

## Cross-Cutting Concerns & Acceptance Checklist

- **Design Fidelity**:
  - [ ] No images, no extra icons (only CSS chevron), no banners, no footers, no extra landing sections.
  - [ ] Light (`#faf9f7`) and dark (`#151312`) modes verified via `prefers-color-scheme`.
  - [ ] All interactive elements (`button`, `select`, `summary`, `a.start`, checkbox `<label>`) `>= 44px` height; all readable text and form inputs `>= 16px`.
  - [ ] `prefers-reduced-motion: reduce` disables transitions.
- **Accessibility**:
  - [ ] Visible `:focus-visible` ring (`3px solid var(--accent)`) on all new controls.
  - [ ] `aria-live="polite"` region announces location results, filter counts, and clipboard copy confirmation.
  - [ ] Proper `<label>` bindings for Tirthankar `<select>` and all Pick-Your-Own checkboxes.
- **Trilingual Support (`en` / `hi` / `gu`)**:
  - [ ] All new UI labels (`Find nearest route`, `5 nearest temples`, `Filter by Tirthankar`, `Pick your own`, `Build my route`, `Copy route link`, error messages) added to `js/data/i18n.js`.
  - [ ] Tirthankar names translated in `js/data/tirthankars.js` for `en`, `hi`, `gu`.
- **Resilience & Edge Cases**:
  - [ ] Geolocation timeout/denial never breaks existing route browsing.
  - [ ] Malformed `?r=` URL parameters safely ignored without crashing render.
  - [ ] Routes with `> 10` stops (via Tirthankar filter or Pick-Your-Own) split cleanly into multi-leg Google Maps links so waypoints are never silently dropped.
