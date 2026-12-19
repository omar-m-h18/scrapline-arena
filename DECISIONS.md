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
