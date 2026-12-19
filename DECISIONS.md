# Scrapline Arena — Design & Implementation Decisions

This log records the *why* behind the UX / branding / arena-theming work on `main`
(2026-12-20). Each module lands as its own commit. The `perf/smooth-arena` branch stays
untouched as the performance lab (it still owns `js/perf.js`, the F3 overlay and the
end-of-match performance report).

---

## Module 0 — Move F3/F4 debug perf UI off `main`

**Decision**
- Remove `js/perf.js`, the `#perfOverlay` (F3), the F4 copy shortcut, and the end-of-match
  `#perfReportCard` / COPY card from `main` only. Keep every actual optimisation (quality
  tiers, dynamic resolution scaling, geometry merging, bot pooling, low-tier material
  swap, etc.).
- Keep a tiny `ScraplineDebug.perf()` hook (tier, dynScale, drawCalls, triangles, frameMs,
  jsMs, submitMs, bots) for headless verification — it renders nothing and costs nothing
  user-visible.
- Scrub F3/F4/COPY mentions from the visible changelog history and add a v0.16 note that
  says the debug overlay/report moved to the performance lab branch.
- The lab branch is not merged/rebased/changed by this work.

**Why**
- The overlay/report are developer tooling requested only for profiling the low-end
  laptop; they should not be part of the player build.
- `perfGpuName` and the `window.ScraplinePerf` sampling hooks were only consumed by
  `perf.js`, so they were removed to keep the hot loop lean.

**Verification**
- `node --check js/main.js js/changelog.js`; grep finds no `perfOverlay|perfReport|
  ScraplinePerf|perf-overlay|perf-report` in `index.html`, `js/main.js`, `css/style.css`.
- Headless WebDriver (chromium via chromedriver + SwiftShader): page loads with only the
  pre-existing favicon 404; `#perfOverlay` / `#perfReportCard` absent; `ScraplinePerf`
  undefined; `ScraplineDebug.perf()` returns tier/draw calls; `js/perf.js` absent on
  `main` and still present on `perf/smooth-arena`.

---

## Module 1 — Menu UX/UI redesign (tabbed overlay, one primary action)

**Decision**
- Replace the single long scroll of mode cards, pickers, help `<details>`, settings and
  secondary buttons with **three tabs**: `PLAY` (default), `HOW TO PLAY`, `SETTINGS`.
- PLAY tab flow: mode cards → the picker that matters for that mode (Arena: 2-column
  compact arena cards; Gauntlet: course list + practice toggle; Pursuit: goal callout) →
  full-width **DEPLOY** button (becomes **RESUME** when paused; `resetGame`/win return it
  to DEPLOY) with a one-line controls hint → compact secondary row
  (`TRAINING`, `RESTART MATCH`, `CHANGELOG`).
- Remove redundant "headers"/clutter: `#overlayKicker`, `#arenaSelect::before` ("ARENA"),
  `.building-head` ("ROOM 01 — EXTRACTION TEST"), `#runTotalStrip`, `#runLegacyBest`,
  `#overlay-foot`, `#pauseRestartNote`, `#tutorialNote`. (The stripped elements' IDs remain
  in the DOM as `hidden` where JS still writes to them, so no JS null hazards.)
- Mode cards get short scannable descriptions; the `N scrap` substring is kept in the
  Arena card so `refreshProfileTexts()` still swaps 100/200 with difficulty.
- When the pause menu opens (`pointerlockchange` unlock / `recoverPointerState`), the
  overlay always returns to the PLAY tab so RESUME is one click; when locked, overlay
  hides.
- Keep the top app bar (brand + RESTART) and all existing element IDs/listeners.
- How-to-play content: goal boxes show automatically in their own panel based on mode
  (`#arenaGoalBox` in Arena, `#runGoalBox` in Gauntlet/Pursuit) instead of hidden inside
  collapsed `<details>`.

**Why**
- Research: clarity + information hierarchy + progressive disclosure; one dominant
  primary action; short labels beat paragraphs. (bggames.medium "Anatomy of the Perfect
  Game UI"; Pangea "Five Key Lessons From Game Design"; renz.is game UI tips.)
- Players should land on a single obvious next action (DEPLOY) and only see options that
  apply to the chosen mode.

**Verification**
- WebDriver 1366×768 window (1366×625 viewport): PLAY active by default; tabs switch
  panels; `DEPLOY` is 46 px full width; cards are 640×600 fitting the viewport.
- `HOW TO PLAY`: missions goal box + controls list visible; `SETTINGS`: quality, skill and
  other settings visible; `modeRunBtn`/`modePursuitBtn` switch pickers correctly and back.
- Clicking `DEPLOY` hides the overlay (headless falls back to drag-look); no runtime errors
  beyond the pre-existing favicon 404.
