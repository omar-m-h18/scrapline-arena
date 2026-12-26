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

---

## Module 2 — Compact top-centre HUD (scrap race + boss bar)

**Decision**
- Turn `#matchHud` into a single-line strip (26 px tall): `YOU 0/200` · two thin 5 px
  tracks stacked · `0/200 UNITS`. Remove the always-visible title row and the sentence
  sub-row from the visual stack; keep `#matchTitle` / `#matchSub` in the DOM as `.sr-only`
  so existing JS updates and screen readers still work.
- Add `#matchYouTarget` / `#matchUnitsTarget` spans filled from `matchProfile.target`
  (100 on Casual, 200 on Normal/Expert) so the target is visible at a glance.
- Slim the boss bar: 7 px HP track, 2 px phase ticks, tighter header, and `#bossHudHint`
  only takes height when it has text (`:empty { display:none }`) — the bar is 41 px tall
  normally and grows by just 12 px for "SLAM INCOMING — MOVE".
- `#topCentreStack` width is 390 px; the stack sits 5 px under the compass.

**Why**
- Research (UI Peeps HUD guide): rank cues P1/P2/P3 and keep the central play area clear;
  persistent info belongs in compact reliable spots. The old stack was ~190 px of opaque
  cards across the top centre during boss fights, hurting visibility. The scrap race is a
  P2/P3 cue; boss HP + slam warning is P1.
- Keeping the DOM nodes for title/sub preserves all existing update paths without code
  churn.

**Verification**
- WebDriver (1366×625 viewport): compass bottom 113 px, stack top 118 px → no overlap;
  stack height 26 px without boss, 71 px with boss, 85 px during the slam warning.
- `#matchYouTarget` shows 200 (Normal); hint is `display:none` at 0 px when empty and
  12 px tall with `danger` class during the telegraph. No runtime errors.

---

## Module 3 — Unique bosses per arena (name, colour, silhouette)

**Decision**
- Add `boss.visual` to every variant in `levels/arena-variants.json`:
  `{ key, name, primary, primaryHex, accent, accentHex }`.
  - Classic → **SCRAP TYRANT** (`tyrant`, crimson `#ff3b4d` / amber `#ffb020`) — horned brute,
    wide shoulders, thick barrel, heavy treads.
  - Foundry → **FORGE HAMMER** (`forge`, molten orange `#ff7a1a` / hot yellow `#ffd166`) —
    wide chassis, twin back exhaust stacks with glowing caps, hammer arms.
  - Spire → **SPIRE WARDEN** (`warden`, cyan `#22d3ee` / ice white `#e0f2fe`) — tall antenna,
    floating halo torus ring, thruster fins, twin-prong cannon, lean frame.
  - Crater → **CRATER COLOSSUS** (`colossus`, violet `#a855f7` / acid green `#a3e635`) —
    huge spiked pauldrons, back armour slab, heavy treads, big cannon, wider arms.
  - Shatter → **SHATTER MONARCH** (`monarch`, magenta `#e879f9` / cyan `#67e8f9`) — crystal
    shards on shoulders/back/head crown, split wing fins, sleek frame.
- Silhouettes are built from the existing merged-part primitives in `bossModelRecipe(key)`
  (boxes, cylinders, spheres, one torus). Six ragdoll parts and `botMat` cached materials are
  unchanged, so hit detection, grapple targets and low-tier Lambert swap still work.
  `buildRobotArm` gained optional `twin` (twin-prong cannon) and `hammer` (oversized fist arm).
- Boss material colours come from the visual: armour = `primaryHex`, accents / emissive =
  `accentHex` (via `cls.accentColor`), cannon emissive = `accentHex`.
- Boss pool is variant-keyed: `ensureBossPoolForVariant(variantId)` parks a boss for the active
  variant (called from `applyArenaVariant` for arena selection and init); a stale parked boss is
  dropped on variant switch. Escort pool unchanged.
- Boss HUD name = visual name (`FORGE HAMMER`, etc.); `--boss-primary` / `--boss-accent` CSS
  vars drive bar border, fill gradient, phase ticks, phase/hint text. The incoming banner uses
  the same vars plus `<NAME> INCOMING` title and `<N> phases` sub-line. Slam ring, landing
  shockwave and spawn explosion use the boss primary colour; bolt colour and death explosion
  already follow `cls.color`.
- `ScraplineDebug.bossState()` reports `name`, `visualKey`, `color`, `accent`.

**Why**
- Research (gamedeveloper.com "How to design formidable and unforgettable enemies"; boss-fight
  principles): memorable bosses combine distinct appearance, behaviour and congruent attacks —
  colour + silhouette should let a player identify the encounter instantly, and the HUD/telegraphs
  must share that colour language.

**Verification**
- WebDriver across all 5 arenas: unique `names`, `visualKey`, `color`, `accent` and banner titles;
  HUD name matches visual; `--boss-primary` / computed border colour matches JSON; boss uses
  `MeshLambertMaterial` on low tier; every variant's first respawn reused the same pooled boss
  `uid` (`poolReuse: all true`); zero runtime exceptions beyond the favicon 404.
- Screenshots confirmed visually distinct silhouettes for Classic, Foundry, Spire, Crater and
  Shatter (horned brute / exhaust-stack hammer unit / antenna+halo twin-cannon / spiked pauldron
  colossus / crystal-shard monarch).

---

## Module 4 — Unique arena terrains (data-driven markings + backdrops)

**Decision**
- Add a `terrain` block to each variant in `levels/arena-variants.json`:
  `{ floorStyle, markings[], backdrop[] }`.
  - `floorStyle`: `grid` (Classic), `plates` (Foundry), `concentric` (Crater), `fracture`
    (Shatter — no grid; islands have no floor), `none` (Spire — islands). Only `grid`
    creates the `GridHelper`; everything else relies on floor colour + markings.
  - `markings`: `[x, z, w, d, colorInt]` thin flat strips merged per colour into a single
    unlit `MeshBasicMaterial` mesh (≤ 2 colours per arena → ≤ 2 draws). Non-colliding.
    Classic: cyan slide-lane strips + amber hazard perimeter/pad rings.
    Foundry: molten orange channels + centre vent ring + amber pad rings.
    Crater: ember inner ring + radial cracks + dark outer ring.
  - `backdrop`: `[x, y, z, w, h, d, colorInt]` boxes outside the perimeter walls merged per
    colour into one `MeshStandardMaterial` mesh (registered for low-tier Lambert swap),
    never added to colliders/LOS/grapple lists, no shadows. Classic: scrap-crane towers +
    girders. Foundry: glowing-capped chimneys, furnace, silo, gantry. Spire: distant sky
    spires + floating slabs. Crater: jagged rim mesas. Shatter: giant crystal shards +
    floating crystal chunks.
- `buildVariantTerrain(group, def)` builds both after `mergeStaticBoxes`; the old
  hard-coded classic slide-strip block was removed and replaced by the markings data.
- Menu arena descriptions updated to describe each theme (grid/hazard yard, molten
  foundry, sky spires, impact crater, crystal deck).
- Budget: ≤ +4 draw calls per arena (2 markings + 2 backdrop), ~300–500 extra triangles,
  everything inside the existing variant group (only the active arena renders).

**Why**
- Research (Barclay level-design guidelines; Luban FPS map rules): give each level a
  dominant theme, readable landmarks/hero props and a distinct visual language while
  keeping collision geometry and routes identical so balance is preserved.
- Keeping terrain in JSON matches the existing data-driven pattern and avoids touching
  gameplay code for future variants.

**Verification**
- WebDriver: all 5 arenas load and render with zero runtime exceptions (only the
  pre-existing favicon 404); arena switch applies correct `drawCalls`/`triangles` on
  Performance tier (63–95 draws / 8.0–8.8k tris in the spawn view including bots).
- Screenshots of all five arenas confirmed distinct floor treatments/markings and
  backdrops (classic hazard yard, orange-channel foundry, purple sky spires, crater
  mesas, magenta crystal shards).

---

## Final verification (all modules)

- `node --check js/main.js`, `node --check js/changelog.js`, JSON parse of
  `levels/arena-variants.json`, `weapons.json`.
- Grep on `main`: no `perfOverlay|perfReport|ScraplinePerf|js/perf.js`; `js/perf.js`
  absent from `main` (`git ls-files js/perf.js` empty) and present on
  `perf/smooth-arena` (still at `139456f`).
- End-to-end WebDriver run: initial menu (PLAY tab, DEPLOY, classic), tabs switch
  help/settings panels, arena click switches to Crater, DEPLOY hides overlay, boss =
  CRATER COLOSSUS (HUD name/phase/target `/200`, Lambert low-tier material), damage to
  phase 2 spawns 1 escort, run/pursuit/arena mode switches work — zero errors.

---

## Module 5 — Realistic arena overhaul I: framework + Salvage Yard (`classic`)

**Research**
- The Level Design Book — Research (`book.leveldesignbook.com/process/preproduction/research`): gather real-world reference before blockout/art pass (photos, plans, flow).
- The Level Design Book — Environment Art (`book.leveldesignbook.com/process/env-art`): theme/time-of-day/palette first; art pass iteratively, "start big"; **readability** (busy art hurts legibility; reserve colour coding for gameplay); clustering; materiality; one hero prop/landmark per map.
- World of Level Design — "Seeing the World as a Level Designer": landmarks orient the player; set-dressing tells the story of a place; photo reference makes places feel real.

**Decision**
- Keep every gameplay collider, block AABB, spawn, pickup and jump-pad position unchanged — this is an art pass over the locked blockout (layout is the game).
- Add a `realism` block per arena in `levels/arena-variants.json`: `{ theme, floorTexture, holoRings, props[] }` plus existing `palette` / `blocks` / `terrain` colours retuned to natural, lower-saturation real-world materials.
- New JS framework in `js/main.js` (inserted before `buildVariantTerrain`):
  - `makeFloorTexture(kind, baseHex)` — 128×128 procedural `CanvasTexture` once per kind+colour (`asphalt|concrete|dirt|grate`), baked base tint, `RepeatWrapping`, tiled `repeat = max(4, round(half/5))`, applied to the floor material as `map` with material colour white. `lambertForMat` extended so low-tier Lambert swaps include the texture map in the cache key and copy `map` (textured floor survives Low / Performance tiers).
  - `ARENA_PROP_BUILDERS` — primitive builders `(a,b,color) -> entries[]`: `gantryCrane`, `containerStack`, `drumCluster`, `tireStack`, `officeCabin`, `pole`, `railCar`. Placed by `props` entries `[name, x, y, z, rotY, a, b, color]`, merged per colour into one mesh per colour bucket via `mergePartGeoms` (cached `boxGeom`/`cylGeom`, Standard material registered for Lambert swap, `frustumCulled=false`, `matrixAutoUpdate=false`, no shadows, never added to colliders/LOS/grapple targets).
  - `ARENA_SKIN_THEMES` + `collectBlockSkins` — block detail (pillar caps/base/bands, deck fascia/underside/hazard stripes, crate straps/lids, beam flanges) placed just outside each block AABB and merged into the same colour buckets.
  - `buildArenaRealism(group, def, scaledBlocks)` — runs after `buildVariantTerrain`, buckets skin+prop entries per colour, adds optional non-colliding visual liquid plane (`liquidY`/`liquidColor`, for island maps later).
- `buildArenaVariant` changes: themed arenas pass `trimColor = null` (no sci-fi neon trim boxes), skip the floor `GridHelper`, skip `createVariantHoloRing` when `realism.holoRings === false`, collect scaled blocks for skinning, call `buildArenaRealism`.
- `classic` → **SALVAGE YARD** (Auto salvage / scrap metal yard, overcast late afternoon): asphalt textured floor (`floorStyle: "plain"`); blocks re-coloured to architecture (concrete pillars, rust/blue/olive container roofs, steel gantry decks/rails, crushed-car cubes, scrap bales, pipe bundles); markings = faded yellow perimeter lanes, white dashed centre lanes, yellow pad outlines, oil/tire stains; backdrop = warehouse sheds, stacked containers, scrap heaps; props = gantry crane behind north wall (hero landmark), containers along inside walls, office cabin on east wall, corner utility poles, drum clusters, tire stacks, tall container stacks above the wall. Remove the 3 holo rings. Menu row `index.html` updated to SALVAGE YARD + new idea copy.

**Why**
- Real-world reference & art-pass principles (above) make the arena read as a scrapyard while keeping layouts/routes identical.
- Hero landmark (gantry crane) + clustered props + muted palette keep gameplay colours (enemy class colours, pickups, telegraphs) loud.
- Merging by colour and reusing cached geometry keeps draw calls near baseline.

**Verification (headless Chromium + SwiftShader, 1366×625, Performance tier)**
- `node --check js/main.js` passed; JSON parse passed.
- Zero runtime exceptions (only pre-existing favicon 404); menu row reads `SALVAGE YARD`.
- `ScraplineDebug.perf()` classic: **50 draws / 10,550 tris** (baseline before module: 46 draws / 3,450 tris) → +4 draws (+8.7%, within the +10% budget); tris from added prop/skin detail.
- Screenshots reviewed: asphalt texture + painted dashed lanes + oil stains, concrete yard walls, container stacks (rust/blue/olive), office cabin, poles, drums, tires, gantry crane above north wall — reads as a salvage yard.

---

## Module 6 — Realistic arena overhaul II: Steel Mill (`foundry`) + Quarry Pit (`crater`)

**Decision**
- New prop builders in `ARENA_PROP_BUILDERS`: `furnaceTower`, `chimney`, `silo`, `storageTank`, `pipeRun`, `ladle`, `excavator`, `haulTruck`, `conveyor`, `boulder` (all merged per colour, non-colliding, no shadows).
- New skin themes: `mill` (steel-dark bands/caps + hazard deck stripes) and `quarry` (dirt-dark strata bands/caps + hazard stripes, no crate straps).
- `foundry` → **STEEL MILL** (night shift): brightened concrete floor (`floorTexture: "concrete"`, `floorStyle: "plates"`), brick furnace columns, steel catwalks, rust platforms, ingot/slag-pot blocks, steel crane rails; markings = glowing orange molten channels + centre ring + hazard bay outline + soot drag marks; backdrop = blast furnace tower with hot band, glowing-capped chimneys, silos, pipe gantries; props = hero `furnaceTower` behind north wall, orange ladle `gantryCrane` over the mill, two chimneys outside, corner silos, horizontal storage tanks along east/west walls, long pipe run, slag `ladle`s, drum clusters. Palette retuned to a readable night shift (dark slate sky, warm key/fill).
- `crater` → **QUARRY PIT** (golden hour): dirt floor (`floorTexture: "dirt"`, `floorStyle: "concentric"`), stepped rock bench blocks in stone tan, steel crusher towers, boulder blocks, yellow machinery block; markings = bench rings + haul-road ruts + yellow blast-pad chevrons; backdrop = quarry rim mesas, conveyor tower/boom, excavator silhouette with bucket, spoil heaps; props = conveyor along east wall, excavator in NW corner, haul truck in SE corner, boulder clusters along walls. Menu rows in `index.html` updated (STEEL MILL / QUARRY PIT).
- Block colours consolidated to ≤ 7 (foundry) / 5 (crater) distinct colours; backdrop/prop colours merged to stay inside the +10 % draw budget.

**Why**
- Same real-world research principles: one dominant theme + time of day, hero landmark (blast furnace / quarry excavator+conveyor), clustered props, materiality (concrete, brick, steel, rust, dirt), muted environment so class colours/pickups/telegraphs stay loud.
- Blocks remain exactly the same colliders/spawns/pickups; only colours and added decorative geometry change.

**Verification (headless Chromium, Performance tier, 1366×625)**
- `node --check js/main.js`, JSON parse — pass; zero runtime exceptions.
- `ScraplineDebug.perf()`: foundry **46 draws / 5,482 tris** (baseline 42 / 3,258 → +4 draws, +9.5 %); crater **55 draws / 4,014 tris** (baseline 51 / 3,614 → +4 draws, +7.8 %). Both within the +10 % draw budget.
- Screenshots reviewed: STEEL MILL reads as a night foundry (concrete floor, molten orange channels, brick columns, catwalks, chimney/furnace glow); QUARRY PIT reads as a dusty open-pit quarry (dirt texture, strata-banded rock blocks, bench rings, conveyor, yellow machinery, excavator/haul truck).

---

## Module 7 — Realistic arena overhaul III: Offshore Rig (`spire`) + Viaduct Demolition (`shatter`)

**Decision**
- New builders: `helipad` (deck disc + ring + H), `derrickTower` (4-leg lattice tower + crown + drill pipe), `flareBoom` (mast + angled boom + tip), `roadway` (asphalt slab + edge lines + lane dashes for deck tops), `rebar` (rusted bars), `wreckingCrane` (base + cab + angled boom + cable + ball). New skin themes `rig` and `viaduct`.
- `legalism liquid plane`: `realism.liquidY` + `realism.liquidColor` adds a large non-colliding `MeshBasicMaterial` plane below island maps (built in `buildArenaRealism`) so falling into the void reads as open sea / ravine water. No gameplay change (void death threshold stays y < −8; plane sits just below the platforms).
- `spire` → **OFFSHORE RIG** (dawn over open sea): palette pale blue-gray sky + cold steel + safety orange; pillars → steel jacket legs / crane pedestals, decks → steel platform modules, crates → orange equipment containers + steel housings, overhead beams → orange crane booms; backdrop = distant flare boom, platform legs/deck, crane tower, west platform; props = hero `derrickTower` behind north wall, `flareBoom`, **helipad** on the main centre deck, pipe run on the south deck, drum cluster on the main deck; sea plane at y −12 (`liquidColor 0x2b4b5e`); no holo rings. Boss display name `SPIRE WARDEN` → `RIG WARDEN` (visual key `warden` and colours unchanged).
- `shatter` → **VIADUCT DEMOLITION** (stormy dusk): slate blue-gray sky, weathered concrete, steel girders, rebar rust, hazard yellow; the four 12×6×12 islands become severed highway deck segments with asphalt `roadway` slabs + lane dashes + edge lines, corner pillars → concrete bridge piers, centre pillars → steel trestles, overhead beams → girders, crates → concrete debris; backdrop = remaining viaduct spans/piers, broken east span, distant hillside; props = 4 roadways, 8 rebar clusters at broken edges, hero `wreckingCrane` behind north wall; ravine water plane at y −14 (`liquidColor 0x34424d`); no holo rings. Boss display name `SHATTER MONARCH` → `VIADUCT MONARCH`.
- Boss display names aligned with Module 6 themes: `FORGE HAMMER` → `MILL HAMMER`, `CRATER COLOSSUS` → `QUARRY COLOSSUS` (JSON `boss.visual.name` only; keys/recipes/hud colours unchanged).
- Menu rows updated (`index.html`): OFFSHORE RIG, VIADUCT DEMOLITION; descriptions match themes.
- Colour consolidation to hold the +10 % draw budget: spire blocks 4 → 3 colours (white housings folded into deck steel), backdrop orange folded into steel; shatter blocks 4 → 3 colours (piers folded into deck concrete).

**Why**
- Real-world reference: offshore production platform (jacket legs, modular decks, derrick, flare boom, helipad) and a highway viaduct demolition site (concrete deck segments, piers, trestles, rebar, wrecking crane). One hero landmark each, muted palette, sea/ravine plane makes the island gap read as a real drop.
- Same locked colliders/routes; island spawn slabs, pads, pickups and void death untouched.

**Verification (headless Chromium, Performance tier, 1366×625)**
- `node --check js/main.js`, JSON parse — pass; zero runtime exceptions.
- `ScraplineDebug.perf()`: spire **39 draws / 4,274 tris** (baseline 36 / 3,184 → +3, +8.3 %); shatter **39 draws / 4,830 tris** (baseline 36 / 3,664 → +3, +8.3 %). Both inside +10 % draw budget.
- Screenshots reviewed: OFFSHORE RIG shows sea plane, steel decks, orange crane booms, hazard deck edges, derrick/equipment; VIADUCT DEMOLITION shows concrete piers/deck chunks over ravine water, steel girders, rebar, hazard machine block.

---

## Module 8 — Mob appearance redesign: real-world robot archetypes

**Research**
- Valve Gamefest 2008 "Art in Source" (TF2/L4D) & Gamedeveloper "How Valve Makes Art To Enhance Gameplay": readability = colour + grossly distinct silhouette + detail at chest/weapon level, dark lower body → brighter torso.
- TF2 vs Overwatch readability (Coelho-Kostolny / 80.lv): limited palette, visual rest, colour reserved for class identity.
- Real-world typologies: Boston Dynamics Spot / Ghost Robotics Vision 60 quadrupeds; Brokk / L3Harris T7 tracked demolition/EOD robots; Knightscope security patrol robots.

**Decision**
- Add `regularBotRecipe(name)` (next to `bossModelRecipe`) returning per-part merged-geometry recipes for the three regular classes — same 6-part ragdoll rig (chassis, head, armL, armR, treadL, treadR), cached `boxGeom/cylGeom/sphereGeom`, `mergePartGeoms`, `buildRobotArm` options, `botMat` cache, `registerLambertMesh` + `botPartMeshes`/`grappleTargets` registration, `restPos`/`resetBot`, `hullHolder`, muzzle object unchanged. Unknown names still fall back to the legacy geometry.
  - **Juggernaut → tracked demolition UGV**: wide low light-gray hull + sloped glacis, charcoal roll cage + exhaust stack, amber hazard chevron stripes, low sensor pod with amber beacon, heavy hydraulic arm + heavy shotgun barrel, big tracks with fender and 4 road/idler cylinders per side (+ amber side stripe).
  - **Sniper → quadruped recon walker**: graphite body + equipment pack (armor override `0x3b4450`), four splayed two-segment legs with hip/knee/foot blocks (treadL/R as 2 legs each side), tall sensor mast with optic housing, lens barrel + violet lens, antenna whip + tip, counterweight; light stabilizer arm + long rail barrel (length 1.18), violet optics (`accentColor 0xa855f7`).
  - **Assault → humanoid security patrol android**: high-vis yellow torso + chest plate + rounded shoulder pads + hip block + backpack, dark collar/belt, pale-cyan chest light; white-ridge helmet with single cyan visor slit + chin guard + ear modules; light arms + compact carbine barrel; slim two-segment legs + feet.
- `createBot()` generalized: `modelRecipe = bossRecipe || regularBotRecipe(cls.name)`, per-recipe `armorColor`/`accentColor` overrides (boss HUD colors untouched — `BOT_CLASSES[].css/color` still drive minimap/hull bars/rope; `bot.baseColor = actualArmorColor` so flash/reset restore the recipe armor colour), optional `headY`/`headZ`, optional custom tread entries (`tread.posL/posR`, `entriesL/R`, `glowEntriesL/R`).
- `buildRobotArm`: when no dedicated `cannonMat` is passed, barrel entries fold into the dark arm mesh (regular recipes set `cannonMerge: true`) — saves one draw call per regular bot; boss arms keep their dedicated cannon material.
- `ScraplineDebug.state()` gains a `botList` (className, alive, boss/add flags, pos, hp) for verification only.

**Why**
- Three-layer readability: each class now has an unmistakable blacked-out silhouette — wide tracked machine vs tall four-legged walker vs upright humanoid — with class colour on accents/armour and fine detail at chest/weapon. Real-world archetypes make the robots feel grounded; no gameplay stats, hitbox scale, telegraph/bolt logic or class HUD colours changed.

**Verification (headless Chromium, Performance tier, 1366×625)**
- `node --check js/main.js` passed; zero runtime exceptions; screenshots of all three classes reviewed (tracked demolition UGV, quadruped recon walker, yellow humanoid security android).
- `ScraplineDebug.killBot(0)` on Juggernaut: scrap 0 → 15 (damageBot/hitscan hooks intact); bots alive/hp reported via `botList`.
- `ScraplineDebug.perf()` after module: classic 50 draws / 11,030 tris, foundry 46 / 5,962, spire 39 / 4,754, crater 53 / 4,810, shatter 39 / 5,310 — all within +10 % of the pre-overhaul draw baseline (46/42/36/51/36).

---

## Module 9 — Boss drop reward: temporary superweapon OR regular weapon

**Research**
- Kotaku "Five Things That Make For A Good Power Weapon": risk + reward, uniqueness, nuance.
- Gamedev SE "Too awesome to use": rare power gets hoarded → time limits force use.
- Flukz power-up design: guaranteed drops on scripted enemies (bosses) vs probabilistic fodder; clear visual/audio delta.
- Boss Fight Atlas "encounter-specific tool": explicit lifecycle — acquisition, HUD swap, expiry restores previous loadout exactly once, normal builds stay viable.
- Sipher temporary guns: limited ammo, return to main weapon when depleted.

**Decision**
- **Guaranteed drop on boss kill** (Arena, not tutorial): `rollBossDrop(bot)` in `triggerBotRagdoll` picks `kind:'super'` with `boss.reward.superChance` (0.5 in JSON for all 5 variants) else `kind:'weapon'`; random id from `SUPER_WEAPON_IDS` / `NORMAL_DROP_IDS` (shotgun, railgun, rpg, arc, pulse — never pistol). `removeBossBot()` captures the boss position before parking and calls `spawnBossDrop(kind, type, x, findDropSurfaceY(x,z,bossY), z)`.
- **Drop object**: `buildPickupIcon(type, isSuper ? gold : weaponColor)` scaled 1.35, spinning/bobbing above the surface; `BOSS_DROP_TTL = 25 s`, blinks last 5 s; one active drop (`clearBossDrop()` disposes mesh geometry/material on replace/collect/expiry/reset/arena switch); collected within 2.2 m horizontal & 3.2 m vertical; killfeed `BOSS DROP — <NAME>` + status announcement. `.bossDrop` exposed via `ScraplineDebug.state()`; debug helpers `dropNow(kind,type,x,z)`, `collectDrop()`, `expireSuper()`.
- **Temporary superweapons** in `weapons.json` (`"super": true, "duration": 12, "infinite": false`, `kind` field on every weapon):
  - `super_minigun` — **MINIGUN** (`kind:"spray"`): cooldown 0.045, damage 11, knockback 2.5, spread 0.03, 240 ammo, amber `0xf59e0b`; rotary 3-barrel viewmodel.
  - `super_rail` — **SIEGE RAIL** (`kind:"pierce_splash"`): cooldown 0.34, damage 160, knockback 30, 10 ammo, splash radius 3.5 + splash damage 40, violet `0xc084fc`; capacitor/scope viewmodel.
- **Weapon dispatch** (`fireWeapon`): derives `wk = w.kind || currentWeapon`; rocket branch on `wk==='rocket'`; chain on `wk==='chain'`; railgun pierce + `pierce_splash` branch (pierce + splash loop over other bots within splashRadius); tracer width/life & explosion sizes by kind; shotgun/rail self-impulse only for their kinds; super shots skip explosion spam (minigun) and use distinct `playShotSfx` entries.
- **Super lifecycle**: `equipSuperWeapon(type)` sets `superWeapon`, `superExpireAt = simNow + duration`, owned+ammo, equips; `expireSuperIfNeeded()` runs each unpaused frame (second-tick HUD refresh); on timer end or firing last round `clearSuperWeaponState(true)` clears owned/ammo and — only if still current — reverts once to `prevWeapon` (if owned & non-empty) else pistol, status `<NAME> OFFLINE`. `prevWeapon` never stores a super id (Q-prev stays normal-only). `resetGame` / `setupRun` / `setupPursuit` clear super state, roll and drop; `ammoStore` literals add `super_minigun: 0, super_rail: 0`.
- **HUD**: `#hudWeapon` shows `Minigun (240) · 12s` (countdown updates every second and on fire); `PICKUP_CSS` adds super colours; super viewmodels registered in `vmWeaponModels` (no new digit/Q slot — supers are pickup-only).
- `ScraplineDebug.state()` adds `weapon`, `weaponAmmo`, `superWeapon`, `superRemain`, `bossDrop`.

**Why**
- Guaranteed boss reward with a 50/50 split between a time-limited power spike and a permanent loadout weapon; the time limit prevents hoarding, the TTL forces pickup, and expiry restores the prior loadout exactly once. Ordinary gun builds remain fully viable.

**Verification (headless Chromium, Performance tier, 1366×625)**
- `node --check js/main.js js/changelog.js`, JSON parse — pass.
- `dropNow('super','super_minigun')` → drop `{kind:'super',type:'super_minigun',ttl:25}`; `collectDrop()` → `weapon super_minigun, ammo 240, superRemain 11.95, HUD "Minigun (240) · 12s"`; fire via KeyE → ammo 238; `expireSuper()` → `weapon pistol, ammo 12, superW null, HUD "Pistol (12)"`.
- `dropNow('weapon','rpg')` → collect → `weapon rpg, ammo 4, HUD "RPG (4)"`.
- `dropNow('super','super_rail')` → collect → ammo 10; one shot → ammo 9.
- End-to-end: `spawnBossNow()` (hp 420 alive), `damageBoss(999999)` → alive false; within the ragdoll removal window a drop spawned at the boss death position (`kind:'super', type:'super_minigun', y:0.03`).
- Screenshot: gold boss-drop beacon/ring visible in arena, killfeed `BOSS DROP — MINIGUN`.

---

## Module 10 — Fix: solid realistic props (walk-through props) + bot sub-stepping

**Problem (reported + confirmed)**
- Every realistic prop added in Modules 5–7 (containers, office cabin, tanks, silos, chimney, furnace, conveyor, excavator, haul truck, boulders, drums, tyres, poles, helipad, roadway, wrecking crane, derrick, flare boom) was built in `buildArenaRealism()` as visual-only geometry merged into colour buckets — none were registered in `collector.colliders`, so the player and bots walked straight through them ("phasing through blocks"). Only `addBoxBlock()` blocks/walls/slabs had colliders.

**Decision**
- Add `ARENA_PROP_HITBOXES`: per-prop local collision boxes `[cx, cy, cz, w, h, d]` (container stack = one full-height box per stack; crane = two leg boxes only — top girder is overhead; truck/excavator/cabin/crane = body boxes; roadway = thin top slab; rebar = none (decorative spikes); tower/tank/silo/chimney/furnace/conveyor/pipe/ladle/drums/tyres/pole/boulder/helipad = footprint boxes).
- `buildArenaRealism(group, def, scaledBlocks, collector)` transforms each hit box by the prop's placement (`x,y,z,rotY`, rotated half-extents), skips boxes below y=0.12 or entirely above y=9, and pushes `{minX..maxZ, mesh:null, prop:name}` into `collector.colliders`.
- After colour buckets are merged (`bMesh` per colour), each prop collider gets `mesh = bucket mesh of the prop's main colour`, and that merged mesh is added to `collector.losMeshes` + `collector.grappleMeshes` once → bot LOS raycasts, bullets (`weaponTargets` is built from `grappleTargets`) and hooks now respect props; movement solver uses the boxes.
- Bots: integration sub-stepped (max 0.25 m per pass) around `resolveEntityAABB` + `clampToArena`, matching the player's anti-tunneling (was a single un-substepped `addScaledVector(dt)` pass).
- Debug: `ScraplineDebug.collisionAudit()` (per-variant collider/prop-collider counts + spawn/pad/bot-spawn/pickup overlap report) and `ScraplineDebug.colliderAt(x,y,z)`.

**Verification (headless Chromium, 1366×625)**
- `node --check js/main.js` passed; zero runtime exceptions.
- `collisionAudit()`: classic 52 colliders (17 prop), foundry 49 (14 prop), spire 44 (3 prop), crater 40 (9 prop), shatter 39 (5 prop); no spawn/pad/bot-spawn issues; pickup reports are pre-existing block-edge overlaps of the pickup nodes sitting on blocks (unchanged).
- `colliderAt`: classic (28.7,1,-6) → `containerStack` 0.02–2.64; (27.8,1,-19) → `officeCabin` 0–2.8; foundry (-6,1,-56) → `furnaceTower` 0–30; (-38.2,1,14) → `storageTank` 0–3.1; shatter (18,1,-62) → `wreckingCrane` 0–5.98.
- Walking test: player driven +X toward the classic container stops at x≈26.2 and ends outside every collider (`inside: []`); driven −Z toward the north container stack ends at z≈−25.7 outside (`inside: []`).

---

## Module 11 — Decouple Gauntlet Run / Pursuit geometry from the arena-selectable `classic` layout

**Decision**
- Freeze the pre-redesign classic arena definition (as of `6609ef6`) as `levels/run-base-variant.json` (`id: "runbase"`), loaded by `index.html` into `window.SCRAPLINE_RUN_BASE_VARIANT` before `js/main.js`.
- `buildArenaVariant` builds `runbase` as a sixth, non-selectable variant group (`RUN_BASE_VARIANT_ID = 'runbase'`). `applyArenaVariant(id, opts)` maps any `forRun` call (and any direct `'runbase'` request) to the run-base variant; the four `applyArenaVariant('classic', { forRun: true })` call sites now pass `'runbase'`.
- Gauntlet Run, its sky courses/rooms, Pursuit Escape and the Arena boss/pickup/pad/spawn data of classic keep working unchanged, while the `classic` arena definition in `levels/arena-variants.json` is now free to become a bespoke layout.

**Why**
- Gauntlet room zones, rings, beams, perches, cores, sentries and the pursuit spawn/exit are authored against the old classic block coordinates (e.g. Room 01 east room + the pillar at 16,16). Keeping courses on a frozen base lets arenas get real, unique layouts without touching course geometry.
- `levels/run-base-variant.json` is fetched like the other JSON files — static GitHub Pages hosting, no build step.

**Verification (headless Chromium, Performance tier)**
- `node --check js/main.js`, JSON parse pass; zero runtime exceptions.
- `modeRunBtn` → mode `run` (39 draws on performance tier), `modePursuitBtn` → `pursuit`, `modeArenaBtn` → `arena` with the selected arena row active; no errors.

---

## Module 12 — Bespoke arena blockout I: Salvage Yard (`classic`)

**Decision (not a repaint — new level blockout)**
- `classic` now has its own authored layout in `levels/arena-variants.json` (`baseHalf = half = 30`, `scaleXZ = 1`, blocks authored in final coordinates), replacing the shared pillars/decks/crates/beams blockout:
  - spawn apron framed by two entry containers (blue/rust) with a centre gap;
  - three crushed-car cube piles (3-wide towers, first two tiers jumpable cover) and a scrap-bale/pipe stack mid-yard;
  - **crusher shed** (12×6×9 concrete building, flat roof, steel conveyor chute off the east wall) as the west-centre hero mass; roof holds the Railgun pickup;
  - **gantry crane** spanning the north yard — two 18 m ochre legs, 43.5 m girder and a trolley block;
  - compactor hall (east-north), container aisle wall on the east, mixed container wall north-west, low concrete weighbridge plinth with pipe stack west, yard office cabin with step south-east.
  - new spawn/pickup/pad/bot-spawn coordinates: 2 jump pads (spawn apron west + east lane), pickups on floor/deck tops (Railgun on shed roof, Arc on the entry container), bot spawns on open floor, 3-colour block palette consolidated to hold draw calls.
  - markings rebuilt for the new lanes/pads; prop set now dressing only (poles, drums, tyres, outside-wall container stacks — the hero gantry crane is part of the layout).
- Block-skin heuristic extended: large blocks (`h ≥ 2.4`, `w` or `d > 4.6`) get a building cap + base band instead of crate bands/straps.
- Menu copy for Salvage Yard updated.

**Verification (headless Chromium, Performance tier, 1366×625)**
- `node --check js/main.js`, JSON parse pass; `collisionAudit().classic`: 46 colliders (9 prop colliders), **0 spawn/pad/bot/pickup issues**.
- `bossCandidateCounts().classic`: 8 clear boss drop candidates (half of the 16 ring points).
- Perf: **57 draws / 8,130 tris** (previous realistic classic 50 / 11,030; pre-overhaul 46 / 3,450) — new layout has more distinct structures; within ~14 % of the realistic classic baseline.
- Screenshot reviewed: entry containers both sides, centre lane, gantry crane and compactor in distance, crusher shed left, hazard pad/lane markings.

---

## Module 13 — Bespoke arena blockout II: Steel Mill (`foundry`)

**Decision (new level blockout)**
- `foundry` gets its own furnace-hall layout (`baseHalf = half = 40`, authored at final coords):
  - 13×18×13 **blast furnace core** with top gear and an east **downcomer chute**;
  - a **charging catwalk ring** at y=6 (four 3 m-wide deck slabs around the furnace, open corners, four 5.2 m support columns) — the Ring is the main elevated loop;
  - twin **brick chimney stacks** (4×20 and 3.6×18) north-east;
  - **ladle bay**: 10×6×12 steel machine hall (flat roof, roof hoist housing); roof carries the Railgun pickup;
  - **ingot stacks**: paired 2-tier tan cover blocks in the south-west;
  - **rolling mill line** (12×3.2×4 dark machine + roll-stand rail) south-centre-west; **control pulpit** south-east; scrap skip + ladle stand in the north.
  - new spawn/pickup/pad/bot positions (one bot spawns on the south catwalk at y 7.5; pads at west apron + east lane; catwalk Arc pickup at north catwalk); 4-colour block palette; markings rebuilt (hazard lanes, pad frames, soot drag marks); props trimmed to outside-wall skyline + corner drums.
- Menu copy updated.

**Verification (headless Chromium, Performance tier, 1366×625)**
- `node --check js/main.js`, JSON parse — pass; `collisionAudit().foundry`: 46 colliders (11 prop), **0 issues**.
- `bossCandidateCounts().foundry`: **12 clear / 4 blocked**.
- Perf: **31 draws / 4,330 tris** (pre-overhaul baseline 42; realistic shared blockout 46 — net reduction).
- Screenshot reviewed: furnace hall with catwalk ring, furnace core, brick chimneys, hoist housing, lane markings, distant skyline.

---

## Module 14 — Bespoke arena blockout III: Quarry Pit (`crater`)

**Decision (new level blockout)**
- `crater` gets a terraced quarry layout (`baseHalf = half = 38`): centre-north **crusher house** (9×8×9, flat roof) with a hopper block on the south face; **conveyor gantry** running east on two 5 m legs; **terraced rock benches** (1.5 m tier jumpable, 3.0 m outer tier) at NW/NE/SW/SE; three **12 m rock pillars**; stepped tan loading ramp (east-south); site office magazine (SE); two rock-pile cover blocks (west lane / centre-east); new spawn/pad/pickup/bot positions (Railgun on crusher roof, Arc on NW bench top, Pulse ahead of spawn); markings rebuilt (bench lanes, haul-road ruts, pad frames); props trimmed to corner boulders + one haul truck, theme `quarry` dirt floor kept.

**Verification (headless Chromium, Performance tier, 1366×625)**
- `node --check js/main.js`, JSON parse — pass; `collisionAudit().crater`: 30 colliders (4 prop), **0 issues**.
- `bossCandidateCounts().crater`: **8 clear / 8 blocked**.
- Perf: **41 draws / 3,170 tris** (pre-overhaul baseline 51 / 3,614; realistic shared blockout 55 / 4,810 — net reduction).
- Screenshot reviewed: crusher house + conveyor at centre, terrace benches and rock pillars, dirt floor and lane markings.

---

## Module 15 — Bespoke arena blockout IV: Offshore Rig (`spire`)

**Decision (new island-cluster blockout, half 44)**
- Replaced the shared pillar/deck scatter with a real offshore platform cluster over the sea plane (y −12):
  - **spawn apron → approach deck (top 1.6) → west spur → supply deck (top 2.0)** walkable run west, then a running jump up to the **pipe deck** (8×18, top 3.5) with two pipe-rack blocks;
  - **main drill floor** (20×16, top 4.0) with a 12 m **derrick tower** (crown block at 16.5) and an orange drill-rig housing; pipe-deck bridge; **process deck** (16×14, top 4.0) with orange/steel equipment housings and a steel bridge from the drill floor;
  - **helideck** (12×12, top 8.0) on four 7 m jacket legs + yellow H marking prop; **accommodation block** (10×10×10) on a 16×12 deck (north-east); **flare tower** (16 m mast + 9 m boom arm) east; **pedestal crane** with 10 m jib north-west.
  - new spawn/pickup/pad/bot positions: Pulse on the approach deck, Shotgun on the pipe deck west lane, Railgun on the drill floor, RPG on the helideck, Arc on the process deck; pads unchanged on (-20,-20)/(20,20) auto slabs; bot auto-slabs moved into open sea positions around the rig; 3-colour palette (steel, deck, safety orange).
- Menu copy updated.

**Verification (headless Chromium, Performance tier, 1366×625)**
- `node --check js/main.js`, JSON parse pass; `collisionAudit().spire`: 42 colliders (2 prop), **0 issues**.
- `bossCandidateCounts().spire`: **10 clear / 6 blocked**.
- Perf: **35 draws / 4,222 tris** (pre-overhaul baseline 36 / 3,184; realistic shared blockout 39 / 4,754 — at/below baseline).
- Screenshot reviewed from spawn: approach deck, pipe racks, drill floor with derrick + housing, process deck, flare tower boom and crane over the sea plane.

---

## Module 16 — Bespoke arena blockout V: Viaduct Demolition (`shatter`)

**Decision (new island-cluster blockout, half 48)**
- Replaced the four-quadrant scattering with a collapsed twin-viaduct layout over the ravine water plane (y −14):
  - spawn apron → **plaza deck** (10×14.5, top 0.6, overlaps the spawn slab) → **stepped rubble climb** (blocks at top 2.7 and 4.7) up to the **west viaduct deck** (14×34, top 6.0) on three concrete piers;
  - **east viaduct deck** (14×28, top 6.0) on two piers plus a **dropped broken span** (top 4.0) north of it;
  - **crossing steel girders** between the viaducts: two at girder-top 6.0 (walkable bridges at z −6 and z 8) and one lower at top 4.0 (z 14);
  - **jersey barriers** as cover on both decks; **wrecking crane** machine block + counterweight block north-east by the broken span;
  - asphalt `roadway` prop slabs over both decks (lane dashes/edge lines), rebar clusters at broken edges, ravine water plane; new spawn/pickup/pad/bot positions (Pulse on the plaza, Shotgun/Railgun west deck, RPG east deck, Arc on the dropped span; bots on open sea slabs around the rig); 3-colour palette.
- Menu copy updated.

**Verification (headless Chromium, Performance tier, 1366×625)**
- `node --check js/main.js`, JSON parse pass; `collisionAudit().shatter`: 37 colliders (2 prop), **0 issues**.
- `bossCandidateCounts().shatter`: **6 clear / 10 blocked**.
- Perf: **41 draws / 4,614 tris** (pre-overhaul baseline 36 / 3,664; realistic shared blockout 39 / 5,310 — +5 draws / +13 % vs the shared realistic version, within the redesign tolerance for two full viaduct decks + props).
- Screenshot from spawn reviewed: plaza ahead, viaduct piers and girder bridges over the ravine, decks and crane hints.

---

## Final verification — Modules 10–16 (solid props, run-base decoupling, bespoke arena layouts)

- `node --check js/main.js js/changelog.js`; JSON parse of `levels/arena-variants.json`, `levels/run-base-variant.json`, `weapons.json`.
- All five arenas: `collisionAudit()` → **0 spawn/pad/bot-spawn/pickup issues**; boss candidate counts classic 8, foundry 12, spire 10, crater 8, shatter 6 clear ring points.
- Headless Chromium (Performance tier): all 5 arena clicks load, zero runtime exceptions; mode switches `run → pursuit → arena` work against the frozen `runbase` variant.
- Layout block counts: classic 27 → 29 bespoke blocks; foundry 27 → 26; spire 27 → 27 (decks/towers/supports); crater 23 → 16; shatter 20 → 21 — crucially **each arena's structure is now its own** (buildings, towers, bridges, catwalks, decks/piers), not the shared pillars/decks/crates/beams pattern.

---

## Module 17 — Fix: stray pillars (outside walls + one non-solid pillar in Steel Mill), Salvage Yard floor clarity, toast overlap + CSS cleanup

**Problems (reported + confirmed by gstack investigate/review)**
- **Phase-through pillar:** `foundry.terrain.backdrop` had `[30, 17, 0, 1.2, 34, 1.2]` — a 34 m pillar inside the Steel Mill playable area built by `buildVariantTerrain()` (visual-only, never in `collector.colliders`). It was the only backdrop box overlapping playable bounds across all five arenas.
- **Pillars outside the map:** leftover Module 5–7 skyline from `terrain.backdrop[]` (59 boxes total across the five arenas) plus six outside-wall props from `realism.props` (`classic` 2 outside container stacks; `foundry` furnaceTower, gantryCrane, 2 chimneys) showed as stray columns above the 14 m walls.
- **Arena 1 floor unclear:** `classic` had `floorStyle: 'plain'`, dark `floorColor 0x3d4043`, and low-contrast `asphalt` noise. Sampled pixels: floor (37,39,41) ≈ wall (42,43,43); on Low/Performance the surface read as flat dark with floating lane lines.
- **Toast overlapped the top-centre HUD:** measured `#toast` 123–165 px over `#topCentreStack` 118–143 px; also covered the boss bar when it appeared during a toast.
- **CSS cascade bug + leftovers:** Module 2/3 HUD overrides were appended *after* all `@media` blocks, overriding responsive rules (measured at 500 px: `#matchHud` 360 px instead of `min(300px,92vw)`); 10 dead selectors from the tabbed-menu redesign (`building-head`, `help-details`, `howto-details`, `missions-details`, `mode-note`, `overlay-changelog-row`, `overlay-foot`, `race-row`, `training-row`, `control-wide`); typo “12 m rock pillows”.

**Decision**
- `levels/arena-variants.json`: emptied every `terrain.backdrop` array and removed all `realism.props` entries outside `±half`; classic `floorColor → 0x5b5f63`, `palette.hemiGround → 0x5b5e61`, added an expansion-joint painted grid (every 8 m, colour `0x7b8186`) + 4 worn lane-edge marks to `terrain.markings`. Kept all interior props (now all colliding).
- `js/main.js`: `makeFloorTexture('asphalt')` now draws high-contrast aggregate speckle (1800 pts), dark and light worn patches, 5 cracks and two tar seams; `ARENA_PROP_HITBOXES` tightened for `boulder` (1.58×0.78×1.46 S) and `drumCluster` (1.96×0.92×1.15, centred z 0.15) so rocks/outer drums no longer stick out of their colliders.
- **Toast anchoring:** `#toast` is now `position: fixed`; new `positionToast()` sets its top just below the lowest visible top-centre element (`topCentreStack`, `compass`, `tutorialHud`, each read from `getBoundingClientRect`); called in `showToast()`, on `resize`, and every 0.12 s while `.show` in `supportTimers()` so a boss bar / slam hint appearing mid-toast pushes it down.
- `css/style.css`: moved the Module 2/3 block (compact match strip/boss bar/per-variant boss colours) to before the responsive `@media` section so media rules win again; removed 19 dead rules via a selector-matched rule scanner (restoring the shared `.overlay-secondary-row` flex rule that had ridden along with the dead `.training-row` selector, since `.overlay-secondary-row` is live in `index.html`); `#toast` base top 9.5rem fallback while fixed.
- `index.html`: “12 m rock pillows” → “12 m rock pillars”; changelog **v0.19**.

**Verification (headless Chromium, 1366×625 + 500 px responsive probe)**
- `node --check js/main.js`, JSON parse — pass; runtime errors: only pre-existing favicon 404.
- `collisionAudit()`: 0 issues in all five arenas; prop colliders now classic 7, foundry 6, spire 2, crater 4, shatter 2 (outside props gone). `bossCandidateCounts()` unchanged (classic 8, foundry 12, spire 10, crater 8, shatter 6 clear).
- Draw calls (Low→Performance adaptive, same test sequence): classic 57 → **55**, foundry 31 → **25**, spire 35 → **33**, crater 41 → **33**, shatter 41 → **39**; triangles classic 8,130 → 5,430, foundry 4,330 → 3,506, spire 4,222 → 4,090, crater 3,170 → 4,090 (tier scale difference at sample), shatter 4,614 → 4,482.
- Classic floor screenshot (Low): clearly lit asphalt with visible patches, painted joint grid and lane/pad markings. Foundry east-view screenshot: the 34 m stray column is gone.
- Toast rects: with match strip only anchored at stack bottom (no overlap); in Run mode `compass 190–230`, `toast 238–282` (no overlap); with boss bar visible after settle `stack bottom 189`, `toast top 197` (no overlap).
- Overlay secondary row renders as a horizontal flex row (3 buttons same top ~675–680 px).
- CSS braces balanced (628/628); no duplicate DOM ids found.

---

## Module 18 — Fix: boss drop pickup (missing z), floor/visual z-fighting, Offshore Rig layout rebuild (+ Viaduct sea supports)

**Problems (reported; confirmed by headless reproduction + code review)**
1. **Boss drop not collectable.** `spawnBossDrop()` (`js/main.js:5247`) built `bossDrop = { kind, type, mesh, x, y, baseY, ttl }` — no `z` property. `updateBossDrop()` computed `dz = playerPos.z - bossDrop.z` → `NaN`, so `dx*dx + dz*dz < 4.84` was always false: the mesh rendered (it was positioned with the `z` argument) and blinked for 25 s, but walking onto it never picked it up. Headless: `state().bossDrop` showed no `z` key; teleporting to the exact drop x/z left `weapon: "pistol"` and TTL ticking.
2. **Coplanar z-fighting on block skin bands/flanges.** In `collectBlockSkins()` the crate branch's top band (`top - 0.08`, h 0.16) and the beam branch's top flange (`top - 0.07`, h 0.14) landed their top face exactly on the block top; bottom bands/flanges exactly on the block bottom. Different-colour coplanar faces → shimmer on every crate/beam top while moving.
3. **Misclassification: wide decks as beams.** `isBeam = h <= 1.6 && (w >= 20 || d >= 20)` ran before `isDeck`, so spire drill floor (20 wide), foundry catwalks (34), etc. never got the deck edge treatment.
4. **Painted markings z-fighting.** `buildVariantTerrain()` pushed every mark box at `y: 0.02` (height 0.03) regardless of colour bucket → the joint grid added in Module 17 crossed yellow pad frames/lane lines/white lines at the same top plane (y 0.035).
5. **Floating island structures / wall gaps.** Sea planes: spire `realism.liquidY = -12`, shatter `-14`. Blocks with bottom `y = 0` hover 12–14 m over the water (spire helideck legs, pedestal crane, flare tower, all decks unsupported; shatter piers, crane base, rubble climb blocks, plaza; island perimeter walls started at y = 0 leaving a gap beneath them).
6. **Offshore Rig layout flaws:** spawn faced a 1.6 m sheer deck wall 0.5 m ahead; approach deck and west spur overlapped with the same top; bridges at top 3.9 vs decks 4.0 (0.1 m lips to jump); helideck reachable only by hook; nothing supported; pad 2 slab corner collided with a helideck leg.
7. **Island boss spawn on a tiny auto slab.** `spawnBoss()`'s island slab search accepted the 5×5 automatic bot-spawn slabs (top 0.5 ≥ 0.5 threshold), so on spire the farthest "slab" from the player was the auto slab at (4, −28) — RIG WARDEN spawned in open sea, 60 m away.
8. **Viaduct Demolition sea structures** (piers 0..5, wrecking crane base 0..8, rubble steps, plaza) hovered 14 m above the ravine plane.

**Decision**
- `js/main.js`
  - `spawnBossDrop()` adds `z: z` to `bossDrop`.
  - `collectBlockSkins()`: check `isDeck` before `isBeam` (`isBeam` now requires non-deck thin cross-section); crate bands `top - 0.115` / `bot + 0.115` and beam flanges `top - 0.095` / `bot + 0.095` (0.025–0.035 m block-colour lip: no shared plane).
  - `buildVariantTerrain()` markings: bucket order recorded; each colour bucket mesh gets `position.y = bucketIndex * 0.0025`.
  - `buildArenaVariant()`: for `def.islands`, perimeter walls extend from `WALL_HEIGHT` down to `realism.liquidY - 2` (bottom −14 spire / −16 shatter) so they meet the sea.
  - `spawnBoss()` island slab filter raised to `bw < 7 || bd < 7` → ignores the 5×5 auto slabs and narrow landings; boss now lands on approach deck (spire) / plaza (shatter).
- `levels/arena-variants.json`
  - **spire (Offshore Rig) rebuilt:** 56 blocks — spawn step (top 0.8) → approach deck (1.6) → west spur (1.6, abuts) → supply deck (1.6) → pipe bridge → pipe deck (3.0 + orange/steel racks 3.8) → flush bridge (top 4.0) → drill floor (4.0, derrick tower + crown + orange rig housing) → flush bridge → process deck (4.0, two housings) → stair route: gangway A (4.0) → landing B (5.4, 8×4) → landing C (6.8, 6×4) → helideck (8.0, 12×12) with H pad; accommodation bridge → accommodation deck (2.0) + 10×10×10 block; flare tower + boom and pedestal crane + jib now span −13 → 6/16; 26 support legs (1.2–1.6 m) carry every deck from its underside to −13; pickups moved (pulse 0,2.9,29 · shotgun −26.8,4.3,−2.5 · railgun −1.5,5.3,−2 · rpg 12,9.3,16 · arc 24,5.3,−17.5); pad 2 moved to (24,16) (clear of helideck legs, launches toward helideck).
  - **shatter:** piers, wrecking crane base, rubble climb blocks and plaza legs extended to −16 (below the −14 ravine plane); 2 new buttress piers under the dropped span.
- Changelog **v0.20**, README Offshore Rig row updated.

**Verification (headless Chromium, 1366×625)**
- `node --check js/main.js`, JSON parse — pass; zero page errors (`window.onerror` + CDP).
- **Boss drop:** `dropNow('weapon','shotgun',4,22)` → state now includes `z: 22`; teleport onto it → `drop: null, weapon: "shotgun", ammo: 8`. Super drop → `weapon/super: "super_minigun"`, `remain: 12`. Full kill flow: spawned SCRAP TYRANT → `damageBoss(99999)` → ragdoll → drop at boss pos with z (−16.6) → teleport → `weapon: "super_minigun", ammo: 240`, drop cleared.
- `collisionAudit()`: **0 issues** in all 5 arenas; colliders classic 44, foundry 41, spire 72 (56 blocks + auto slabs), crater 30, shatter 43. Spire pickups/pads/bots/spawn all clear.
- Island boss spawn: spire RIG WARDEN at (−0.22, 2.65→ landing, 28.52) = approach deck; shatter VIADUCT MONARCH at (−0.14, 29.63) = plaza deck.
- Perf (Low → adaptive, same harness): classic 55 draws / 5,430 tris; foundry 25 / 3,938; spire 33 / 6,178 (deck legs + extra decks added ~2k tris, same 3 merged colour meshes — draws unchanged at 33); crater 38 / 3,026; shatter 39 / 5,034 — all within ±2 draws of Module 17.
- Screenshots reviewed: spire spawn (open view of the rig with step + approach deck, pulse pickup), high south view (connected decks on legs, stairs up to the helideck, boss bar RIG WARDEN 1/2), stairs view (pipe deck racks, drill floor with derrick, process deck, helideck with pad + pickup).

---

## Module 19 — Island base-plane readability, boss escalation, scattered floor spike hazards

**Problems / requests**
1. Arenas 3 (`spire`, Offshore Rig) and 5 (`shatter`, Viaduct Demolition) read as having an “invisible floor”: they skip the textured floor + markings used by arenas 1/2/4 (`floorStyle: none`, `floorTexture: none`) and only draw a flat single-colour `MeshBasicMaterial` liquid plane at y = −12 / −14. The dark uniform colour (0x2b4a5e / 0x34424d) blended into the sky and had no surface detail, so the space below the decks looked like empty void.
2. Boss fights had no time pressure: the boss stayed the same size/HP/damage no matter how long the player stalled; escalation wanted — the longer alive, the bigger, stronger and harder to kill.
3. Floor spikes — clarified by the user as **scattered floor spike hazards** across the arenas (not boss-attached), damaging the player when they get near them.

**Decision**
- **Island water surface** (`js/main.js`, `levels/arena-variants.json`):
  - `makeFloorTexture()` gains a `'water'` kind (128×128 canvas: 12 tonal bands, 30 curved light crests with dark troughs, 70 foam specks) using the same repeat-wrapped CanvasTexture path as the other floor textures.
  - `buildArenaRealism()` liquid block now builds a `MeshBasicMaterial({ color: 0xffffff, map: waterTex })` tiled at `liquidSize/16` when `realism.liquidTexture !== 'none'`, and merges optional `realism.liquidMarkings` (`[x, z, w, d, color]`) per colour into ≤ 3 flat meshes at `liquidY + 0.035 + i*0.004`.
  - JSON: spire `liquidColor` → `0x3a6b88` + `liquidTexture: "water"` + 15 markings (foam wakes, deep channels, shoals); shatter → `0x4a6a7a` + `"water"` + 14 markings (river current streaks along Z, deep bands, bank silt shoals).
- **Boss escalation** (`js/main.js`, `levels/arena-variants.json`):
  - Each variant `boss.growth = { interval, maxStacks: 5, hpMul, dmgMul, speedMul, scaleMul }` (classic 11s/0.15/0.12/0.035/0.055 · foundry 12s/0.16/0.12/0.03/0.05 · spire 10s/0.14/0.14/0.04/0.06 · crater 11s/0.15/0.12/0.04/0.055 · shatter 10s/0.15/0.13/0.045/0.06); default in `BOSS_DEFAULT_PROFILE.growth`.
  - `updateBossGrowth(dt, bot)` runs in the animate boss block after the slam state machine (only arena, alive, after entrance cutscene, not while player is dead). Every interval calls `applyBossGrowthStep(bot)` (cap `maxStacks`):
    - HP: `maxHp = round(maxHp * (1 + hpMul))`, `hp = min(maxHp, hp + (newMax - oldMax))` (HP% preserved, genuinely more HP to burn).
    - Damage: `bossDmgMul = 1 + n * dmgMul`, applied in `executeBossSlam` (`round(atk.damage * bossDmgMul)`) and `fireBotBolt` (`round(cls.boltDamage * bossDmgMul)` for the boss).
    - Speed: `cls.speedMul *= (1 + speedMul)` per step (composes with phase enrage which also multiplies `cls.speedMul`; fresh cls on respawn).
    - Size: `classScale = baseScale * (1 + n * scaleMul)` + `group.scale.setScalar(classScale)`; `bossScaledRadius(bot, atk)` scales the slam trigger and slam radius by the same ratio. All offsets (slam ring Y, shock mesh, hull bar) already read `classScale`.
    - Feedback: primary-colour explosion, shock ring pulse (`bossShockT = 0.45`), killfeed `BOSS ESCALATION ×N`, toast `BOSS ESCALATING ×N — IT IS GROWING`, small trauma.
  - HUD: boss bar phase label shows `PHASE p/m · ×N`; hint shows `ESCALATION ×N` when no higher-priority slam/recover/critical hint applies.
  - State fields (`bossGrowthStacks`, `bossGrowthTimer`, `bossDmgMul`) initialised in `createBot`, reset in `reactivatePooledBot`, `resetBot` and `spawnBoss`; pooled reactivation also restores `classScale`/`group.scale` to the fresh class scale.
- **Floor spike hazards** (`js/main.js`, `levels/arena-variants.json`):
  - JSON `spikes: [[x, y, z], ...]` (y = supporting floor/deck top) per arena: classic 5 (incl. centre lane (0,8)), foundry 5, crater 5, spire 5 on its decks (spans 1.6/4.0/8.0 tops), shatter 4 (left/right highway decks + plaza). All verified clear of spawn/pads/pickups/botSpawns/blocks/props.
  - `buildArenaSpikes(group, spikes, scale)` merges each patch's steel base plate + centre hub + 1 tall + 6 mid + 8 outer cone spikes into ONE steel Standard mesh (low-tier Lambert-swap registered) and merges the orange danger rings (TorusGeometry at the trigger radius) into ONE unlit transparent mesh → +2 draws per arena only (inactive variants are hidden).
  - Runtime: `ARENA_SPIKES` filled in `applyArenaVariant` (scaled by `variant.scaleXZ`); `updateArenaSpikes(dt)` runs each frame in arena mode (skips cutscene-less states: not in run/pursuit/tutorial, not while dead): when the player's feet are within 1.25 m vertically of the spike's floor and horizontally inside `SPIKE_TRIGGER_RADIUS = 1.9`, `damagePlayer(8, 'SPIKES', {x,z})`, outward knockback 7.5 + upward 4.5, orange burst at the patch, trauma; `spikeTickCd = 0.8` between hits (reset in `resetGame`, `respawnPlayer`, `applyArenaVariant`). Bots ignore hazards.
  - Debug: `ScraplineDebug.spikes()` → {radius, tickCd, count, list}; `state()` now includes `hp` and `dead`; `bossState()` exposes growth fields; `bossGrowNow()` / `bossSkipGrowth(sec)` hooks for tests.
- Changelog **v0.21**.

**Verification (headless Chromium, 1366×625, Low tier, window.onerror + CDP)**
- `node --check js/main.js`, JSON parse — pass; zero page exceptions (only pre-existing favicon 404).
- Draw/tri per arena: classic 57 / 8,390 · foundry 27 / 6,898 · spire 38 / 9,306 · crater 40 / 5,986 · shatter 45 / 7,570 (+2 draws and ~0.7k–2.4k tris vs Module 18 from the spike meshes). Spikes count: 5/5/5/5/4 with expected coordinates.
- Screenshots reviewed: spire high view (bright waving water surface with foam/channels under the decks), shatter high view (river surface with current streaks + silt shoals under the viaduct), classic spike patch (grey cone cluster on dark base inside an orange danger ring).
- Spike damage: hp 100 → 92 after teleporting onto classic spike (0, 0, 8), `tickCd 0.8`, upward knockback applied; stepping away → hp stays 92; standing 2.3 m away (outside 1.9 m trigger) → hp stays 92.
- Boss escalation (classic): base maxHp 420, hp 420, scale 1.85, speedMul 0.58, dmgMul 1, `PHASE 1/3`, growthIn 10.8 s. After 1 forced step: maxHp 483 (+15%), hp 483, scale 1.952 (+5.5%), speedMul 0.6003 (×1.035), dmgMul 1.12, HUD `PHASE 1/3 · ×1` + hint `ESCALATION ×1`, toast `BOSS ESCALATING ×1 — IT IS GROWING`; slam radius 8.5 → 8.97 (scaled with size). Natural timer via `bossSkipGrowth(60)` → stacks 2, maxHp 555, hp 555. Cap: forced steps returned [true,true,true,false,false,false] at 5 stacks; final maxHp 844, scale 2.359, dmgMul 1.6, HUD `PHASE 1/3 · ×5`.

---

## Module 20 — Grounded floors for arenas 3 & 5, secret weapons, cheat codes, killstreak rewards

**Requests**
1. Arenas 3 (`spire`, Offshore Rig) and 5 (`shatter`, Viaduct Demolition) had no real floor — they were `islands: true` floating decks over a `liquidY` water scenery plane. They should have a proper grounded textured floor like arenas 1/2/4.
2. Add easter-egg (secret) weapons.
3. Add cheat codes.
4. Add Call-of-Duty-style score/killstreak rewards (support drones or other relevant rewards).

**Decision — grounded floors**
- `levels/arena-variants.json`:
  - `spire` and `shatter`: removed `islands`, `realism.liquidY` / `liquidColor` / `liquidTexture` / `liquidMarkings` (water scenery). Added `floorColor` (spire `0x4e6473` steel blue-grey, shatter `0x5a6068` concrete grey), `realism.floorTexture` (`grate` steel deck / `concrete`), `terrain.floorStyle: "plates"`, and floor-level `terrain.markings` (perimeter lane lines, spawn bay outline, hazard chevrons, dashed road centre line, crane keep-clear lanes) placed only on open floor.
  - Blocks re-authored to rest on the floor at y = 0: every block with `bottom < 0` was trimmed to `bottom = 0` keeping its **top** and XZ footprint identical (legs/piers/crane/tower become floor-rooted); blocks wholly below y = 0 (spire auto-legs `top 0`, shatter plaza legs `top −0.2`) were deleted. Spire 56→48 blocks, shatter 27→23. All pickups, pads, bot spawns and deck-top spikes remain valid (verified: spikes 5/5 and 4/4 supported at unchanged tops).
  - Because `islands` is false: `buildArenaVariant` generates the coloured floor plane at y = 0 with the tiled procedural texture; skips island auto slabs; walls start at floor level; `resolveEntityAABB`'s floor clamp at y = 0 grounds the player and bots; island void-death / slab boss logic is unused for these variants.
- The previously added `makeFloorTexture('water')` path remains available for future liquid variants but is no longer used by any arena.

**Decision — secret (easter-egg) weapons**
- `weapons.json`: added `golden_pistol` ("Golden Scrapper": hitscan, infinite ammo 12, 0.30 s cooldown, 55 dmg, 12 knockback, gold colour, `reloadTime: 2.2` so the pistol reload cycle works) and `party_popper` ("Party Popper": spread kind, 9 pellets, 16 dmg each, 0.55 s cooldown, 10 ammo, pink).
- `js/main.js`: `WEAPON_ORDER` extended to include both (digits `7`/`8` work via the widened `1–8` key handler; Q/wheel cycle respects existing `canEquip` checks). `buildWeaponModel` gained both silhouettes (viewmodels + any pickup icon use them); `playShotSfx` gained both sounds; `PICKUP_CSS`, `ammoStore` resets in `resetGame`/`setupRun`/`setupPursuit`, and `lockedWeaponHint` entries updated. `index.html #weaponSlots` gained two secret slots (`data-weapon="golden_pistol"` / `"party_popper"`, keys 7/8, `SECRET` lock label) styled in CSS.
- Hidden crates: JSON `eggPickups: [[type, x, y, z], …]` per arena placed on high landmarks reachable by grapple — classic gantry beam (−15, 20.2, −21) + high deck (10, 5.8, −16); foundry furnace roof (−14, 20.4, −14) + low roof (22, 5.4, 26); spire derrick crown (−9, 17.9, −10) + pedestal crane (−34, 7.0, −30); crater 12 m pillars (−16, 13.0, −6) / (16, 13.0, 12); shatter wrecking-crane top (30, 10.6, −22) + highway deck (20, 7.0, 17). `buildEggPickups()` merges each crate's plates/cross into 1 emissive mesh inside the variant group (hidden with the variant; Lambert-registered for low tiers). `applyArenaVariant` maps `EGG_PICKUPS`; `updateEggPickups(dt)` spins/bobs crates and unlocks+equips within 2.4 m with killfeed/toast `SECRET UNLOCKED — …`; `resetGame` restores crates each match. Not available in run/pursuit/tutorial.
- Debug: `eggPickups()`, `unlockSecret(type)`.

**Decision — cheat codes**
- Passive keyboard buffer `cheatFeed(e, tagNow)` called from the main keydown listener: letters a–z and arrow keys mapped to `u/d/l/r`; buffer flushed after 2.5 s idle; ignored in inputs/select/textarea or when the menu overlay is visible; arena gameplay only (not run/pursuit/tutorial).
- Codes: `GOLD` / `PARTY` unlock the secret weapons; `IDDQD` = 20 s invulnerability (`cheatInvulnUntil`, early return in `damagePlayer`); `IDKFA` = all six normal weapons owned + full ammo; Konami `↑↑↓↓←→←→BA` (`uuddlrlrba`) = Golden Age (both secrets + full arsenal).
- Every cheat sets `matchCheated = true`; `bumpArenaBest()` refuses to save arena best scores when cheated; `resetGame` clears all cheat timers/flags/buffer and restores loadout. Feedback via toast + killfeed + status. Debug hook `cheat(code)`.

**Decision — killstreak rewards**
- New state: `lifeKillStreak` (reset in `respawnPlayer` and `resetGame` via `resetStreakRewards()`), `aegisUntil`, `playerOvershield`, `watchdogDrone`, `MORTAR_SHELLS`, `mortarRingPool`. `damageBot(bot, dmg, impulseDir, knockback, fromStreak)` and `triggerBotRagdoll(..., fromStreak)` thread a flag; streak-asset kills pass `true` so they never advance the streak. `registerStreakKill()` is called for player kills in arena (inside `triggerBotRagdoll` when `!fromStreak`).
- **3 kills — WATCHDOG DRONE:** lazily created merged mini-quad + eye + ring (`ensureWatchdogDrone`, hidden until active; 0 draws when inactive; Lambert-registered). `activateWatchdogDrone()` gives 18 s; while active it orbits the player at radius 2.1 m, +2.5 m up, follows smoothly, and every 0.55 s fires a tracer at the nearest alive bot within 32 m: `damageBot(bot, 7, dir, 2, true)` + spark. Hides itself on expiry/death/mode change.
- **5 kills — MORTAR STRIKE:** `callMortarStrike()` schedules 3 shells (1.15 s + k·0.65 s telegraph) at the 3 nearest alive bots (small jitter on follow-ups) using pooled additive torus rings (grow at trigger radius 5.5 m). Each impact spawns an orange explosion, trauma, and deals 55 damage + 10 knockback to all alive bots within 5.5 m horizontally / 5 m vertically (bots only, no self-damage) with `fromStreak = true`.
- **7 kills — AEGIS OVERDRIVE:** `activateAegisOverdrive()` sets 12 s timer and 60-point overshield. `damagePlayer` absorbs `playerOvershield` before hull for all non-VOID sources; HUD shows `+N` next to HULL (`#hudShield`). While active, `fireCooldown = w.cooldown * 0.7` (`AEGIS_FIRE_RATE`). Expiry clears the shield and calls `updateHUD()`.
- Beyond 7: every +3 kills relaunches the Watchdog Drone.
- HUD: new `#streakStat` in `.hud-right` (`STREAK` value `#streakHud`, `#streakNext` showing `NEXT: DRONE n TO GO` / active timers `DRONE 12s` / `MORTAR INBOUND` etc.); hidden in run/pursuit/tutorial modes via CSS body classes. `updateStreakHud()` is dirty-checked via `lastStreakHudKey`.
- `updateStreakSystems(dt)` called every frame after `updateArenaSpikes(dt)` in animate; clears rewards on non-arena modes, updates drone/mortar/aegis timers and HUD. `updateEggPickups(dt)` also called there.
- Debug hooks: `streakState()`, `forceStreakKill()`; `state()` already exposes hp/dead.

**Verification (headless Chromium, 1366×625, Low/Performance)**
- `node --check js/main.js`, JSON parse — pass; zero runtime exceptions on all pages.
- Grounded floors: spire & shatter spawn `state().pos = [0, 0.95, 36 / 40]`, standing on solid floor (no void death); `collisionAudit()` 0 issues all five arenas; boss candidate counts now spire 14 clear / 2 blocked, shatter 13 / 3 (non-island ring logic); `spawnBossNow()` on spire spawns RIG WARDEN at (0.1, 1.2, −37.8). Draw/tri: classic 58 / 8,438; foundry 27 / 6,898; spire 38 / 8,334 (was 38 / 9,306; floor plane, no water); crater 40 / 5,986; shatter 44 / 7,306 (was 45 / 7,570); all within pre-change draw counts (+1 for egg crates, −1 water/markings). Screenshots show a textured steel-deck floor with lane lines (spire) and concrete floor with road/perimeter markings (shatter), structures resting on the ground.
- Secret pickups: classic `eggPickups()` lists both crates; teleporting onto gold crate → `weapon: "golden_pistol", ammo: 12`, crate marked collected; party crate → `party_popper`, ammo 10.
- Cheat codes: real key events `g o l d` → `weapon: "golden_pistol"`, `cheated: true`, toast `GOLD — GOLDEN SCRAPPER UNLOCKED`; debug `cheat('party')` equips Party Popper; `cheat('idkfa')` unlocks all 8 slots (pistol..party all not locked); `cheat('iddqd')` → `invulnRemain: 20`, standing on a spike while invulnerable leaves hp 100.
- Killstreak: `killBot(0)` → streak 1, HUD `1` / `NEXT: DRONE 2 TO GO`; `killBot(1)` → streak 2; 3rd kill → `droneActive: true`, `droneRemain: 17.9`, HUD `DRONE 18s`; drone damaged Assault (120→113); 5th kill → `mortarShells: 3`, `MORTAR INBOUND`; mortar impact dealt 55 (Assault 113→44 after combined hits), shells decrement; 7th kill → `aegisRemain: 11.95`, `overshield: 60`, HUD `AEGIS 12s`; standing on a spike with the shield up absorbed the hit (`overshield 60→52`, hp unchanged 100).

---

## Module 21 — Dash ability, synthesized event SFX (no music), killstreak reset on death

**Requests**
1. Add a dash ability.
2. Add more sound effects — strictly not music or music-based.
3. Killstreak (COD-style scorestreak) rewards must only work if earned without dying and the counter must reset when the player dies.

**Decision — dash ability**
- New bind action `dash` in `DEFAULT_BINDS` defaulting to `ShiftLeft`; added a Keyboard settings bind row (`Dash` → SHIFT) and removed `ShiftLeft` from the hard-coded fire fallback in `actionForCode` (KeyE / ShiftRight still alt-fire). `tryStartDash()` runs from the keydown action branch on non-repeat press.
- Constants: `DASH_SPEED = 24`, `DASH_TIME = 0.16`, `DASH_COOLDOWN = 1.2`; state `dashUntil`, `dashReadyAt`, `dashDirX/Z`.
- Direction: `currentMoveWish()` returns the normalized WASD/touch/gamepad input direction, or facing direction (yaw forward) when idle.
- Integration (player movement step): if `dashingNow`, sets horizontal velocity to `dashDir * DASH_SPEED`, zeroes acceleration, skips xz damping and the non-hook speed cap for the burst; gravity and hook constraints untouched. Active hooks are released at dash start, sliding is cancelled. After the burst normal damping/caps apply (arena soft cap decays excess toward 12; run hard cap 22).
- HUD: existing SPEED stat's sub-label now includes `<span id="dashState">`; `updateDashHud()` (called every frame in animate) shows `DASH READY` (cyan, `.ready`) or `DASH n.ns`. State resets in `resetGame` and `respawnPlayer`. Debug hook `dashNow()`.

**Decision — SFX expansion (no music)**
- Added `playGameSfx(name)` next to `playDamageSfx`: uses only existing `sfxTone` / `sfxNoise` Web Audio oscillator + filtered-noise primitives with per-event throttling (`gameSfxLastAt`, 55–160 ms gaps), respects `sfxEnabled`, `ensureAudio`, `unlockAudio` and `audioMasterGain`. No audio files, no sequencer, no melodies/music.
- Events wired: `dash` (tryStartDash), `jump` (grounded jump + hook-jump boost in doJumpOrBoost), `land` (transition air→grounded with pre-resolve velocity.y < −5), `footstep` (grounded + horizontal speed > 3.2 every 0.32 s sim), `pickup` (floor pickup loop + collectBossDrop), `drop` (spawnBossDrop), `secret` (unlockSecretWeapon announce), `cheat` (triggerCheat), `bossIncoming` (spawnBoss), `bossLanding` (finishBossCutscene), `bossPhase` (advanceBossPhaseIfNeeded + applyBossGrowthStep), `bossSlam` (executeBossSlam), `multikill` (triggerBotRagdoll mkBonus), `spikeHit` (updateArenaSpikes damage), `shieldHit` (damagePlayer overshield absorb), `streakDrone` (activateWatchdogDrone), `mortarIncoming` (callMortarStrike), `mortarImpact` (updateMortarStrike impact), `aegis` (activateAegisOverdrive), `win` / `lose` (showMatchWin), `respawn` (respawnPlayer).

**Decision — killstreak reset at moment of death**
- `damagePlayer()` lethal branch now calls `resetStreakRewards()` immediately after `playerDead = true` (in addition to the existing call in `respawnPlayer()`), so on death the streak immediately becomes 0 and any active Watchdog Drone is hidden, pending mortar shells/rings are cleared and cancelled, and Aegis Overdrive timer/overshield are zeroed.
- `registerStreakKill()` now also early-returns when `playerDead` is true, so kills caused while dead / by residual effects can never rebuild the counter before respawn.
- Debug hook `hurtPlayer(dmg)` added for death-path verification.

**Verification (headless Chromium, 1366×625, Performance tier, window.onerror + CDP)**
- `node --check js/main.js`, `js/changelog.js`, JSON parse — pass; zero runtime exceptions (only pre-existing favicon 404 on first page load).
- Dash (classic arena): teleport (0, 1.05, 22), yaw 0; HUD `DASH READY`; real `ShiftLeft` keydown → after 450 ms `pos` z 22 → 20.8, `vel = [0, 0, -24]`, HUD `DASH 1.1s`; immediate `dashNow()` returned `false` (on cooldown); after cooldown HUD `DASH READY` and `dashNow()` returned `true`.
- Streak reset on death: after 5 forced streak kills, `lifeStreak: 5, droneActive: true, mortarShells: 3, dead: false, hud "5"`. `hurtPlayer(9999)` → immediately `lifeStreak: 0, droneActive: false, mortarShells: 0, aegisRemain: 0, overshield: 0, dead: true, hp: 0, hud "0", hudNext "NEXT: DRONE 3 TO GO"`. A forced kill while dead left `lifeStreak` at 0.

---

## Module 22 — Boss identity beyond stat scaling: arena-signature special attacks

**Requests**
1. Keep each arena boss's unique visuals/colors/phases/adds/enrage/growth and existing slam + shotgun behavior.
2. Give every boss archetype one distinct signature special attack configured per variant (`boss.special` JSON) instead of only stat scaling.
3. Follow project pooling/no-allocation rules for telegraphs; no `THREE` allocations in per-frame paths; clean lifecycle cleanup on death/mode switch/reset; debug hooks for verification; update README / AGENTS / DECISIONS.

**Decision — `boss.special` config and 5 signatures**
- `levels/arena-variants.json`: added `boss.special` to all five variants; `js/main.js` `BOSS_DEFAULT_PROFILE.special` fallback + `BOSS_SPECIAL_DEFAULTS` defaults per type normalized by `bossSpecialSpecFor(bot, type)` (merges profile only when the type matches; `bossAutoSpec` cached on the boss at `spawnBoss`).
- **classic / Scrap Tyrant — `charge` (BULL CHARGE):** 0.95 s floor lane band (`bossChargeBand`, 3.4 m wide, length clamped to first wall via `bossCastWallDist` ray-vs-collider AABB, re-aimed at the player for the first 60% then locked for the last ~0.4 s); active 0.55 s dash at 30 m/s driven by the existing sub-stepped bot integration + `resolveEntityAABB` (velocity override inside the integration step, stops on wall/bounds with impact burst + trauma), hits the player once within 2.6 m (vertical |Δy| ≤ 4 m + `hasLOS`) for 20×`bossDmgMul` + knockback along the charge.
- **foundry / Mill Hammer — `mortar_volley` (MOLTEN ERUPTION):** 4 preallocated rings at the player's cast position + 3 deterministic offsets `[[0,0],[5.2,0],[0,5.2],[-4.4,4.4]]`, radius 4.2 m, pulsing during the 0.5 s cast telegraph, detonating sequentially at 0.95/1.35/1.75/2.15 s after cast (`bossMortarRings[4]`, heights via `findDropSurfaceY`); each blast = explosion + `mortarImpact`, 18×`bossDmgMul` if player within radius, feet rel Y in [-2.5, 4.5] and `hasLOS`; player-only damage, no killstreak advancement.
- **spire / Rig Warden — `laser_lance` (RAIL LANCE):** 1.15 s thin beam (`bossLaserBeam`, unit cylinder via `setBeam`) tracks the player then locks aim point for the last 0.40 s with brighter accent colour; fire instant is hitscan along the locked ray stopped by collider AABBs (`bossCastWallDist`, 70 m cap); damages player 22×`bossDmgMul` if unobstructed projection is within 1.1 m of the player centre; tracer flash + impact explosion + trauma; 0.22 s bright active flash then recover.
- **crater / Quarry Colossus — `shockwave` (SEISMIC RING):** 1.0 s pulsing wind-up ring at the boss's local ground (`bossSpecialFloorY`), then expands from 1.5 m to 26 m at 17 m/s (dedicated `bossWaveRing`); collision per frame while active: player horizontal distance in `[prevR−0.7, r+0.7]` AND `feetY − waveBaseY < 1.25` AND `(grounded || velocity.y < 2.0)` (documented in code: only low targets hit; jumping over it or standing on raised decks clears it), one hit per cast (`bossSpecialHitPlayer`), 16×`bossDmgMul` + outward knockback.
- **shatter / Viaduct Monarch — `fan_barrage` (MONARCH FAN):** 0.85 s three-line fan (`bossFanLines[3]` at −30°/0°/+30°, wall-clamped, aim locks last 0.30 s), then TWO waves 0.32 s apart of 7 pooled enemy bolts in a ±30° horizontal fan (aim pitched at locked aim point). Extracted `spawnPooledBolt(bot, origin, dir, speed, damage)` from `fireBotBolt` so fan bolts share the exact pooled bolt mesh/record path and wall/SEG_SAMPLES collision; bolt damage = `damage` (9) × `bossDmgMul`, speed 28.

**Decision — state machine, unlock, gating, lifecycle**
- Bot fields: `bossSpecialState` (0 idle / 1 telegraph / 2 active+recover), `bossSpecialKind/Spec/Timer/RecoverTimer/Cd/Elapsed/ActiveTime/HitPlayer/DirX/Z/AimX/Y/Z/Origin*/FloorY/WaveRadius/WavesFired/Mortar*`, `bossAutoSpec`. All reset in `createBot`, `spawnBoss`, `reactivatePooledBot`, `resetBot`, `resetBossSpecialFields`.
- Unlock rule: available automatically when `bossPhase >= special.unlockPhase` (default 2) OR `bossGrowthStacks >= special.unlockGrowth` (default 1) — `bossSpecialUnlocked`. Auto-cast (`tryStartAutoBossSpecial` → `bossSpecialReadyToCast` → `startBossSpecial`) only when idle special + `bossSlamState === 0` + `bossSpecialCd <= 0` + `attacksAllowed()` + `bossCutsceneT <= 0` + `gameMode === 'arena'` + `!playerDead` + unlocked + range (`minRange`/`maxRange`) + `hasLOS(eye, playerPos)` for charge/laser/fan (mortar/shockwave no LOS). Special and slam never overlap: the slam block is skipped while `bSpecialActive`; special only starts while `bossSlamState === 0`. Initial `bossSpecialCd = max(2, cooldown * 0.5)` in `spawnBoss`; cooldown ticks only in the idle branch of the boss update (bot loop is skipped in run/pursuit/cutscene).
- Lifecycle: `updateBossSpecial` aborts + `clearBossSpecialState(bot)` immediately if boss dead / not arena / cutscene. Single helper `clearBossSpecialVisuals()` hides ALL special meshes (charge band, 4 mortar rings, laser beam, wave ring, 3 fan lines — all preallocated once at init, `visible=false`, added to scene once); called from `updateBossSpecial` abort, `endBossSpecial`, `clearBossSpecialState` (used by `triggerBotRagdoll` isBoss, `removeBossBot`, `resetBot`/`reactivatePooledBot` isBoss), plus explicit calls in `resetGame`, `applyArenaVariant`, `switchMode` non-arena, `setupRun`, `setupPursuit`. Module-level scratch `bsVecA-D` — no `THREE` allocations per frame; geometry shared/preallocated.
- HUD/sfx: existing `#bossHudHint` shows `NAME — MOVE` during telegraph / `NAME ACTIVE` during active; cast start only: killfeed `BOSS SPECIAL — NAME`, toast `NAME — hint`, `playGameSfx('bossPhase')`; impacts reuse `bossSlam` / `mortarImpact` (no new DOM ids, no CSS edits, no new sfx names).
- Debug: `ScraplineDebug.bossState()` gained `specialType/specialKind/specialState/specialTimer/specialCd/specialUnlocked/visualsActive`; `state()` gained `bossSpecial` object (type, kind, state, timer, cd, unlocked, visualsActive); helpers `bossSpecialNow(type?)` (bypasses unlock/cd/range/LOS/slam, finishes cutscene if needed, returns state), `bossTryAutoSpecial(ignoreCd?)` (clears cd only, never bypasses unlock/gates), `bossSpecialDebug()`, `bossSkipCutscene()`.
- Docs: README boss section signature-specials table + unlock rule; AGENTS bullet; this entry. Files changed: `js/main.js`, `levels/arena-variants.json`, `README.md`, `AGENTS.md`, `DECISIONS.md` (no `index.html`/CSS changes).

**Verification**
- `node --check js/main.js && node --check js/changelog.js && python3 -m json.tool levels/arena-variants.json >/dev/null` — exit 0.
- `git diff --check` — clean (no whitespace errors).
- Headless Chromium CDP script (`/tmp/opencode/m22_test.mjs` + `/tmp/opencode/m22_inpage.js`, 640×400, swiftshader, overlay hidden, page `error`/`unhandledrejection` + CDP `Runtime.exceptionThrown` + console/Log errors captured): **0 exceptions, 0 console errors, 0 page errors**. Per arena (fresh `spawnBossNow()`, player teleported toward arena centre, `ScraplineDebug.bossSpecialNow()`):
  - Initial state all five: `state 0`, `visualsActive 0`, `specialUnlocked false`, phase 1, growth 0, initial `specialCd` 4.42/4.9/4.4/4.92/4.9, correct `specialType` (charge/mortar_volley/laser_lance/shockwave/fan_barrage), names SCRAP TYRANT / MILL HAMMER / RIG WARDEN / QUARRY COLOSSUS / VIADUCT MONARCH.
  - Telegraph (`bossSpecialNow()` returned 1): state 1, expected visible mesh counts 1/4/1/1/3 (`visualsActive` matched), boss HUD hint `BULL CHARGE — MOVE`, `MOLTEN ERUPTION — MOVE`, `RAIL LANCE — MOVE`, `SEISMIC RING — MOVE`, `MONARCH FAN — MOVE`.
  - Advancement to completion: all five reached state 2 and returned to `specialState 0`, `visualsActive 0`, cooldown set to config (9/10/9/10/10); player hp damage exact: classic 100→80 (charge 20), foundry 100→82 (mortar 18), spire 100→78 (laser 22), crater 100→84 (shockwave 16), shatter 100→82 (fan 2×9).
  - Cleanup: forcing a fresh telegraph then clicking the same arena row (`applyArenaVariant` + `resetGame`): `visualsActive` went 1/4/1/1/3 → 0, `bossState() === null`, `state().bossSpecial.state 0`. Classic `ScraplineDebug.setMode('run')` with telegraph active: `bossState() === null`, `visualsActive 0`, state 0, mode `run`.
  - Unlock/auto rule: classic at phase 1/growth 0/`specialUnlocked false`, `bossTryAutoSpecial(true)` returned false and `specialState` stayed 0 for 2 frames even with `specialCd` ≤ 0 and range/LOS OK; `bossGrowNow()` → growth 1, unlocked true → `bossTryAutoSpecial(true)` returned true, state 1 (charge / visuals 1), completed state 0 / visuals 0. Spire at phase 1/growth 0 locked similarly (`tryBeforeUnlock false`, state 0); `damageBoss(220)` → hp 200, phase 2, unlocked true → `bossTryAutoSpecial(true)` returned true, state 1 (laser_lance / visuals 1), completed state 0 / visuals 0.
- Orchestrator independent re-run + supplemental checks (`/tmp/opencode/m22_extra.mjs` + `/tmp/opencode/m22_extra_inpage.js`): full `m22_test.mjs` re-passed (0 exceptions / 0 console errors / 0 page errors); shockwave jump-over (player kept ~3.2 m above wave base during crossing) `hp 100→100` (`passed: true`); laser_lance fired through intervening wall segments (`blockedCount >= 4` samples at y 2.2 m between boss and player) `reachedFire: true`, `hp 100→100` (`passed: true`). Still not exercised end-to-end on a timer: natural 30–60s boss spawn schedule (spawns forced via `ScraplineDebug.spawnBossNow()`).

---

## Module 23 — Pursuit Escape second route, route-specific best times & sector splits

**Requests**
1. Add a second Pursuit Escape route (WEST LONG HALL in Room 02 / the west room) alongside EAST EXTRACTION (Room 01), with route-specific spawn/exit/guards/waves/sectors/grades and per-route best-time storage (east legacy key preserved; west new key).
2. Add two intermediate sector splits per route, shown live in the run HUD and on the results card; practice must still never save bests.
3. Add a route picker to the Pursuit overlay UI (visible only in pursuit mode), persist the selected route, show each route's best, and keep the overlay open when picking a route from the menu.
4. Generalize pursuit runtime/minimap/HUD/scoreboard/debug away from east-only constants, keep Gauntlet Room 01/02 and arena mode intact after leaving pursuit, and keep the drone scramble/no-hull-damage behaviour on both routes.

**Decision — route data model**
- `PURSUIT_ROUTES` holds two route objects (`id`, `name`, `shortTag`, `courseIdx`, `bestKey`, `spawn`, `yaw`, `pitch`, `exit`, `exitRadius`, `grades`, `guards`, `waves`, `triggers`, `sectors`, `mapPts`, `desc`) + `activePursuitRouteId` (persisted in `scraplinePursuitRoute.v1`, validated, default `'east'`) + `pursuitRoute()` (east fallback). Removed the old east-only constants `PURSUIT_ROOM_IDX`, `PURSUIT_SPAWN`, `PURSUIT_EXIT`, `PURSUIT_GRADES`, `PURSUIT_BEST_KEY`, `PURSUIT_TRIGGER_POINTS` and flags `pursuitTrigMid/pursuitTrigLate`; nothing in active pursuit logic references east room indices or hardcoded coordinates.
- **east / EAST EXTRACTION (ROOM 01, courseIdx 4):** spawn (12.5, 1.05, 17) yaw 0.12 pitch 0.06, exit (20, 3, -18) r 3.2, grades S<16 / A<24 / B<40, guards `[[16,-12],[19,-6]]`, waves `{z:4, points:[[12,14],[18,16]], toast:true}` and `{z:-8, points:[[15,12]]}`, triggers the original 6 points, sectors `MID YARD (14.5, 5, r 6.5)` + `DOOR APPROACH (17.5, -6, r 6.5)`, best key `scraplinePursuitBest.v1` (legacy, `{best, grade}` shape unchanged so existing bests still load).
- **west / WEST LONG HALL (ROOM 02, courseIdx 5):** spawn = Room 02 spawn (-19.5, 1.05, 17) yaw 0 pitch 0.05, exit = Room 02 exit ring (-19.5, 3, -18) r 3.2 (grounded player y≈0.9 keeps 3D distance ≈2.1 < 3.2, matching east), grades S<20 / A<28 / B<42 (mirrors gauntlet Room 02), best key `scraplinePursuitBestWest.v1`. Guards `[[-20.5,-13],[-17,-10]]`, wave 1 `{z:4, points:[[-19,14],[-15,13]], toast:true}`, wave 2 `{z:-8, points:[[-19,12]]}`, triggers the guards + wave points + entry fallback (-19.5, 17), sectors `MID LANE (-18.5, 5, r 4.5)` + `DOOR APPROACH (-18.5, -6, r 4.5)` — positions chosen clear of the Room 02 extraBlocks (hurdle at z=9, high perch at (-14,-4), west-wall jut at z≈-8, mid-lane block at (-18,0)), non-overlapping with each other and with spawn/exit, and inside the Room 02 zone x[-23,-6] z[-21,21]. `mapPts` follows the clear lane for the minimap.
- Per-route best: `loadPursuitBest(route)` reads `route.bestKey` (`{best:number}`), `setupPursuit` reloads `pursuitBest` for the active route, `finishPursuit` saves only to `route.bestKey` when non-practice and faster; route `.pr-best` labels, `#runBest`, scoreboard `#sbRunBest` and results all read the active route's record.

**Decision — runtime generalization**
- `setupPursuit` uses `route.courseIdx` for `currentCourseIdx`, course-group visibility, `setActiveZone`, ring reset/`setRingStates`, and its `course`; copies `route.spawn/yaw/pitch` into player/yaw/pitch/lastPassedCenter, beacon at `route.exit`, initial checkpoint distance computed from spawn→exit, grades/goal/status/toast from route fields. `updatePursuitMode` pulses `RUN_COURSES[route.courseIdx].rings[0]` (both rooms' ring 0 is the EXIT ring, so arrow/next-ring-marker/beacon remain correct on both routes; ring positions are never mutated, and `setupRun` resets ring mats/scales and calls `setRingStates` so Gauntlet Room 01/02 are unaffected). Minimap route line/exit use `route.mapPts`/`route.exit`; rescue teleport uses route spawn/yaw/pitch. `resetSpiderPoolForPursuit` spawns two `'guard'` drones at `route.guards`; `spawnPursuitWave` unchanged (per-point pool activation); dead-drone respawn walks `route.triggers` and respawns as `'hunt'` when `pursuitStarted || pursuitWaveFired[0]`, else `'guard'` (replaces `pursuitTrigMid`). `pursuitSavedCourseIdx` is captured once in `switchMode` when entering pursuit from a non-pursuit mode (before `gameMode` changes) and is not overwritten by route switches/setupPursuit while already in pursuit; leaving pursuit to Gauntlet clears it and keeps the active route's `currentCourseIdx` so Gauntlet opens that room when unlocked (`setupRun` falls back to the first unlocked floor otherwise); arena reset clears it and pursuit arrays.
- Sector splits: `pursuitWaveFired[]` (route waves), `pursuitSectorsDone[]`, `pursuitSectorSplits[]`, `pursuitSplitHudUntil` reset in `setupPursuit`. In `updatePursuitMode`, after route start (or practice activity > 0), each not-done sector records `practiceMode ? pursuitActivityTime : pursuitTime` once when the player's XZ is within `sector.r`, sets `#runSplit` to `'S1 LABEL · time'` with `.split-good`, shows a toast and holds for 2.2s sim (cleared only when the window expires and no surge is active, preserving the SURGE message). `finishPursuit` builds `#runResultSplits` as DOM child `<div>` rows via `textContent` (no HTML injection): `S1 LABEL  time` for reached sectors and `—` for unreached; `setupPursuit` clears the element and its `setText` cache. No timer start before first action means pre-start wandering can never log a 0.00 split.
- Scoreboard pursuit branch: `#sbMode` `PURSUIT · <route name>` (+ `· PRACTICE`), `#sbSub` `<ROOM 0x> · Hold Tab`, `#sbRunCourse` route name, `#sbRunRing` `SECTORS n/2 · EXIT|ESCAPED`, `#sbRunCores` drones `n/5`, `#sbRunBest` route best.

**Decision — route picker UI**
- `index.html`: `#pursuitRouteList` (role=group, aria-label "Pursuit route") directly after `#pursuitGoalBox`, with two `<button class="pursuit-route-row" data-proute="east|west">` rows containing `.pr-tag`, `<strong>` route name and `.pr-best` (`BEST --:--`).
- CSS: `#pursuitRouteList { display:none }`, `body.pursuit-mode #pursuitRouteList { display:flex }` — this mirrors exactly how `#pursuitGoalBox` is shown/hidden (it is pure CSS on `body.pursuit-mode`; there is no JS toggle for the goal box), so the list only appears while Pursuit mode is selected on the overlay and never in Arena or Gauntlet Run; row styling mirrors `.arena-row`/`.course-row` with the pink pursuit accent.
- JS: `refreshPursuitRouteUI()` syncs `.active`, `.pr-best` labels (reading each route's storage key), `#pursuitGoalBox` text, `#runGoalText` (only in pursuit), and an open Pursuit overlay kicker; called at init, on route select, in `setupPursuit` and `finishPursuit`. `setPursuitRoute(id, restartInPursuit)` validates, persists `scraplinePursuitRoute.v1`, reloads `pursuitBest`, refreshes UI, and restarts via `setupPursuit()` only when in pursuit (`restartInPursuit !== false`). The `.pursuit-route-row` click handler records whether the overlay was open and re-asserts `overlayEl.classList.remove('hidden')` after selection so picking a route from the menu never leaves the overlay hidden into an unlocked sim. `ScraplineDebug.pursuitRoute(id)` sets/persists, calls `setupPursuit()` only if `gameMode === 'pursuit'`, returns active id or `false` for unknown ids (no arg returns current id). `state().pursuit` adds `routeId/courseIdx/routeName/best/exit/spawn/sectorsTotal/sectorsDone/sectorTimes/sectors/waveFired/sectorHudUntil/activeCourseIdx/activeRing0` (keeps legacy `trigMid/trigLate` mirroring `waveFired[0/1]`).

**Files changed:** `js/main.js`, `index.html`, `css/style.css`, `README.md`, `AGENTS.md`, `DECISIONS.md` (all inside the repo; nothing committed).

**Verification**
- `node --check js/main.js && node --check js/changelog.js && python3 -m json.tool levels/arena-variants.json >/dev/null && python3 -m json.tool levels/run-base-variant.json >/dev/null && python3 -m json.tool weapons.json >/dev/null` — exit 0 (`VERIFY_OK`).
- `git diff --check` — exit 0, no output (clean).
- Headless Chromium CDP harness `/tmp/opencode/m23_test.mjs` + `/tmp/opencode/m23_inpage.js` (HTTP 8156, CDP 9344, fresh profile, 800×500, swiftshader, seeded `scraplineStages.v1` cleared `[4]`; captured CDP `Runtime.exceptionThrown`, console=`error`, `Log.entryAdded` errors + page `error`/`unhandledrejection`): **65/65 checks passed, 0 exceptions, 0 console errors, 0 page errors**.
  - Menu: initial arena shows 2 route rows, `#pursuitRouteList` computed display `none`, goal box `none`, east row active, both labels `BEST --:--`. Gauntlet Run mode: route list `none`; Room 02 before pursuit `ring0 [-19.5,3,-18]` (`RING 1/1 · EXIT`, row 5 active); Room 01 reference `ring0 [20,3,-18]`.
  - Enter pursuit via `#modePursuitBtn` click: mode `pursuit`, overlay stays visible, `body.pursuit-mode`, route list `flex`, goal box `block`, routeId `east`, courseIdx 4, activeCourseIdx 4, spawn `[12.5,1.05,17]`, exit `[20,3,-18]`, best null, sectorsTotal 2, waveFired `[false,false]`, 2 active guards at (16,-12)/(19,-6), zone walls hit at x=8/23 and not at x=-23/-6.
  - Click west row while overlay open: overlay still visible, routeId `west`, `WEST LONG HALL`, courseIdx/activeCourseIdx 5, spawn `[-19.5,1.05,17]`, exit `[-19.5,3,-18]`, 2 guards at (-20.5,-13)/(-17,-10), `localStorage['scraplinePursuitRoute.v1'] === 'west'`, west row active / east inactive, zone walls hit at x=-23/-6 and not x=8/23, goal box + `#runGoalText` mention west hall.
  - West spawn after frames: pos `[-19.5,0.9,17]`, collider probes around player (center ±0.4 at y 0.35/0.5/1.2) 0 hits; `collisionAudit()` total 0 issues (classic/foundry/spire/crater/shatter all 0).
  - Waves west: teleport (-19.5, 1.05, 3) → waveFired `[true,false]`, 4 active drones; teleport (-19, 1.05, -9.2) → waveFired `[true,true]`, 5 active. Waves east: teleport (20.5, 1.05, 3) → `[true,false]`, 4 active; (20.5, -9) → `[true,true]`, 5 active.
  - Practice (west): `#runSplit` `PRACTICE — DRONES DORMANT`; 2 guards + `placeDrone(2, x+0.8, z, 'hunt')` stayed at identical positions over 6 frames (active 3), hp 100, velocity `[0,0,0]` (no chase, no scramble); waves did not fire at spawn. Practice off restores empty split label.
  - West sectors (timer started via real KeyW keydown/keyup): sector 1 at (-18.5, 5) → done 1, times `[0.20, null]`, HUD `S1 MID LANE · 0:00.20` with `split-good`; re-teleport inside same sector stayed done 1 with identical time; sector 2 at (-18.5, -6) → done 2, times `[0.20, 0.55]`, HUD `S2 DOOR APPROACH · 0:00.55`. HUD cleared to `''` after its 2.2 s sim window (wall time 3945 ms). Mid-run scoreboard: `PURSUIT · WEST LONG HALL`, `ROOM 02 · Hold Tab`, `WEST LONG HALL`, `SECTORS 1/2 · EXIT`, `0/5`, best `--:--`; hidden on Tab keyup.
  - West finish: teleport (-19.5, 0.95, -18) (3D distance to exit 2.05 < 3.2) → finished, results `.show`, splits `["S1 MID LANE  0:00.20", "S2 DOOR APPROACH  0:00.55"]`, grade `S`, time 2.85 s (`NEW BEST!`), `scraplinePursuitBestWest.v1 = {"best":2.85,"grade":"S"}` (full precision 2.8499999999999983), `scraplinePursuitBest.v1` still null, west row `BEST 0:02.85`, east row `BEST --:--`.
  - East run: setup routeId `east`, courseIdx 4, pos `[12.5,0.9,17]`, 2 guards near (16,-12)/(19,-6) (within 0.4 m guard wander: (16.04,-11.94)/(18.94,-6.04)), zone walls east; sectors `S1 MID YARD · 0:00.20`, `S2 DOOR APPROACH · 0:00.35`; scoreboard `PURSUIT · EAST EXTRACTION` / `SECTORS 1/2 · EXIT`; finish at (20, 0.95, -18) → time 0.45 s, splits `["S1 MID YARD  0:00.20", "S2 DOOR APPROACH  0:00.35"]`, `scraplinePursuitBest.v1 = {"best":0.45,"grade":"S"}`, west key byte-identical `{"best":2.85,"grade":"S"}`, row labels east `BEST 0:00.45` / west `BEST 0:02.85`.
  - Practice finish (east): `NOT SAVED — PRACTICE`, splits `["S1 MID YARD  —", "S2 DOOR APPROACH  —"]`, both localStorage best strings unchanged.
  - Drone contact on west (timed): placed hunt drone 0.75 m from player → hp 100 → 100, dead false, velocity `[-4.913, 2.8, 0]`, toast `SKITTERED! speed scrambled`, 3 active drones.
  - Mode exit from west pursuit: `activeRing0` during pursuit `[-19.5,3,-18]`; `setMode('run')` lands Gauntlet Room 02 (activeCourseIdx 5, ring0 `[-19.5,3,-18]` identical to pre-pursuit reference and pursuit, checkpoint `RING 1/1 · EXIT`, courseSelect block, routeList `none`, goalBox `none`, row 5 active & unlocked, body `run-mode`); clicking course row 4 → ring0 `[20,3,-18]` checkpoint `RING 1/1 · EXIT`; row 5 → `[-19.5,3,-18]` again. `setMode('arena')` → mode arena, body classes empty, overlay visible, arenaSelect display grid, route list/goal box `none`, bots Juggernaut/Sniper/Assault all alive, active drones 0, `bossSpecial.visualsActive 0`, collisionAudit 0 issues.
  - Reload (fresh document, seeding disabled): persisted route `west` active (east inactive), `state().pursuit.routeId === 'west'`, labels `BEST 0:00.45` (east) / `BEST 0:02.85` (west), localStorage keys intact.
- Untested: real pointer-lock/keyboard gameplay through a full natural route (verification drives positions via `ScraplineDebug.teleport` and synthetic key events, not a real-time two-minute foot run); no browser outside headless SwiftShader Chromium.

## Module 22 — Procedural animation & game feel

**Requests**
1. Take the 3D animations of the game to the next level (3dviz-pro-max workflow).
2. Finish and serve the web app locally; commit locally without opening a PR.

**Decision — zero-asset procedural animation, no gameplay changes**
- All work is transforms/pooled FX in existing `js/main.js`; no new assets, libraries, build step, or gameplay/balance edits. New state is plain scalar springs on the closure (no per-frame allocations) plus one persistent `bot.anim` record per bot (`makeBotAnim` in `createBot`, `resetBotAnim` in `resetBot`/`reactivatePooledBot`; `lugs/lugRz/lugRy` survive resets), and `resetPlayerFeelState()` in `resetGame` + reduced-motion toggle change.
- **Player feel:** `updatePlayerFeel` computes stride head-bob (`camBobPhase/Amt`, `camBobX/Y`), landing eye-dip spring (`camLandDip`), strafe roll, dash roll and decays `viewFovPulse`; `triggerLandingFeel(impactVy)` runs once on hard landings, `triggerDashFeel()` in `tryStartDash`, `triggerPadLaunchFeel(jp)` on jump pads. `viewFovBonus()` is layered onto arena FOV (skipped for cutscene/death/third-person), run and pursuit targets. `updateViewModel` replaces the bare recoil position write with spring recoil (`triggerViewModelShot` per fire), look-lag sway, stride bob, breathing, strafe lean, reload tilt and equip raise.
- **Reduced motion:** zeroes bob/dip/strafe/dash roll and FOV pulse, scales viewmodel feel ×0.25 (recoil ×0.3), hides hook beads/pulse, and skips landing/dash/pad ring+spark triggers (existing camera FOV/recoil reductions stay).
- **Bots:** `updateBotAnimation` drives smooth shortest-arc yaw, per-class gait (Assault biped stride + counter arm swing; Sniper 4-leg rock + telegraph crouch at `sniperState===1`; tracked Juggernaut/boss/escort pod rock + six accent-colour glow `lugs` under tread meshes), head aim at player, fire recoil (`kickBotRecoil` in `fireBotBolt`/`fireSniperShot` + muzzle sparks), hit flinch + side roll (`kickBotFlinch` in `damageBot`), air tuck + landing squash spring + dust ring (airTime>0.22 s), idle sway, and whole-rig squash/stretch around `bot.classScale` (boss growth re-applied every frame). Boss is skipped while `bossCutsceneT>0`.
- **Hooks:** `createHookVisual` adds 3 shared-geometry energy beads; `updateHookVisual` streams them palm→anchor, thickens the rope with tension, pulses the tip; `shootHook` emits attach sparks; `releaseHook` hides beads and resets rope/tip scales.
- **Pooled FX:** added `sparkPool` (shared box geometry, gravity + floor bounce) and `ringPool` (shared flat torus, eases outward and fades), routed through `fxList` with `kind:'spark'|'ring'` (unknown kinds still fall to `explosionPool`, never push one); `spawnSparkBurst(pos,color,count,power)` caps low/performance tiers to 2 sparks (`animDetailOn()`); `spawnShockRing(x,y,z,color,maxRadius,life,opacity)` is used for landings, dash, pads, bot deaths, pickups, eggs, hook attach, RPG and boss slam. Pools cap at 32 and hide meshes on release.

**Verification (headless Chromium via Playwright, SwiftShader, 1440×900, http://127.0.0.1:8000/index.html)**
- `node --check js/main.js` and `node --check js/changelog.js` pass. Harness runs (`harness.mjs baseline` + two Module 22 scenarios): zero page errors; console only shows the expected three.js r150 deprecation warning and favicon/health 404s.
- Perf: pre-change baseline under SwiftShader was drawCalls 44 / triangles 7518. Post-change baseline sample: 45 / 7630 (one transient pooled FX active); clean hero sample: 34 / 7306. Low tier sample with live FX/bots: 88 / 9726 (frameMs 46.9, jsMs 1.67), no errors.
- Hook: RMB at (-7, 1.2, 8) facing a wall moved the player x −7 → −12.15 in ~0.5 s; screenshot `w01-rope-a.png` shows rope, 3 streaming beads and attach sparks. Under Reduce motion the rope still attached and pulled (pos x −12.1, vel −14.74) with steady rope and no beads (`v18-rm-hook.png`).
- Landing from y=8.5 → 0.9 produced the expanding grey shock ring on the floor (`w04-land-a.png`); dash (`dashNow()`) reached 24.0 m/s on the HUD and moved the player; jump pad at (11.5, 1.5) launched the player to y≈10.9; all without errors.
- Bots: Juggernaut landing dust ring visible on spawn (`w11-bot-Juggernaut-a.png`), Assault airborne pose (`w11-bot-Assault-a.png`), `killBot(0)` ragdoll + ring/sparks succeeded; `spawnBossNow()` + `bossSlamNow()` ran telegraph → recovery (slamState 1 → 0, scale 1.85 kept) with no errors.
- Low tier (`#qualitySelect=low`) dash/fire/landing ran clean; Reduce motion toggle clean. Local server still serving `index.html` at http://127.0.0.1:8000/index.html.

---

## Module 24 — Startup lazy arena building, idle prebuild + GPU warm, per-frame HUD dirty-checking

**Requests**
1. Stop building all six arena variants synchronously at init; build only the selected arena at startup and build the rest lazily in idle time (menu only) with a synchronous fallback for any path that needs a variant before the idle queue reaches it.
2. Warm each lazily built variant on the GPU offscreen (compile + texture upload + small render) so the first arena switch / Run / Pursuit entry doesn't pay shader/VBO upload in gameplay.
3. Cut per-frame HUD DOM churn with dirty-checking while keeping identical DOM output.
4. Expose debug state/helpers so the lazy/prebuild/warm behaviour can be verified headlessly, and keep all existing arena/collider/geometry/Run/Pursuit behaviour unchanged.

**Decision — lazy build core + synchronous fallback**
- Startup (`js/main.js` after `buildArenaVariant`) builds only `loadArenaVariantId()` (default `classic`) via the new `ensureArenaVariantBuilt(id, fromIdle)`. `RUN_BASE_VARIANT_ID='runbase'`, `ARENA_SELECTABLE_IDS` derives picker order from `ARENA_VARIANT_DEFS`, `variantDefForId(id)` resolves selectable defs or `window.SCRAPLINE_RUN_BASE_VARIANT` (sets `.id='runbase'`). `ensureArenaVariantBuilt` is idempotent: returns an existing `ARENA_VARIANTS[id]`, otherwise calls `buildArenaVariant(def)` (which publishes `ARENA_VARIANTS[def.id]` only after all arrays/groups exist) and attaches classic extras. `buildsInIdle` / `buildsSyncOnDemand` are counted only after `startupBuildPhaseDone` (set right after the initial variant is built). `initialBuiltVariantIds` records the single startup-built id.
- Idle queues start as: `arenaPrebuildQueue = ['runbase', then remaining selectable ids in picker order]`, `arenaWarmQueue = initialBuiltVariantIds.slice()` so all built variants get warmed too.
- `ensureAllArenaVariantsBuilt()` builds all 5 selectable + `runbase`. `applyArenaVariant(id, opts)` calls `ensureArenaVariantBuilt(id)` immediately after mapping runbase and before resolving the variant (last fallback also `ensureArenaVariantBuilt('classic')`), so arena-row clicks, `switchMode('run'/'pursuit')`, `setupRun`, `setupPursuit` and debug paths all work before the idle queue runs. The `.arena-row` click guard now checks `ARENA_VARIANT_DEFS[arenaId] || arenaId === RUN_BASE_VARIANT_ID` instead of `ARENA_VARIANTS[arenaId]`; `.arena-row` `mouseenter` moves a queued id to the head of `arenaPrebuildQueue` (priority hint). `collisionAudit()` and `bossCandidateCounts()` call `ensureAllArenaVariantsBuilt()` first so they still cover all variants with the same keys/shape.
- `eastRideStrip` (created after the startup build block) is only ever parented to the classic group: `attachClassicVariantExtras(variant)` adds it to `variant.group` when `variant.id === 'classic'`, called from `ensureArenaVariantBuilt` (after a build) and at strip creation when classic exists. The old `else scene.add(eastRideStrip)` fallback is removed so the strip can never leak into other arenas; if classic is not built yet the strip stays detached until classic is built.
- Floor textures: `makeFloorTexture` cache entries are now cloned per variant (`ftexBase.clone(); ftex.needsUpdate = true;`) before setting `repeat`, so lazy build order can never mutate another built variant's floor repeat; clones share `.source`.

**Decision — idle prebuild + GPU warm scheduler**
- `pumpArenaPrebuildTick(force)` handles at most ONE build + ONE warm per tick. `arenaPumpBlockedReason()` gates: `paused !== true` → `gameplay`, overlay has `.hidden` → `overlay-hidden`, `!probeDone && qualityMode==='auto'` → `probe`, `document.hidden` → `hidden`, `bossCutsceneT > 0` → `cutscene`, `playerDead` → `dead`. Blocked ticks record the reason in `arenaIdleStats.lastPumpBlockedReason` and reschedule 250 ms later; working ticks reschedule 40 ms; when both queues are empty `arenaIdlePumpActive=false` and no timer remains.
- Scheduling: `scheduleArenaIdlePump(delayMs)` uses `requestIdleCallback(fire, {timeout:150})` with a companion `setTimeout(delayMs + 200)` backstop (cancels the idle handle if the backstop wins); falls back to plain `setTimeout` when `requestIdleCallback` is absent. A single pending-pump guard (`arenaIdlePumpScheduled`) prevents double scheduling. `startArenaIdlePrebuild()` schedules the first pump 300 ms after init (bottom init, before `requestAnimationFrame(animate)`), so the Auto menu probe and first paint run first.
- `warmArenaVariantGpu(id)` (skip if warmed/missing): allocates one module-level 64×64 `WebGLRenderTarget` lazily (`arenaWarmRT`, never per warm); saves camera position/quaternion (preallocated scratch) and all built groups' visibility; sets target group visible; `renderer.compile(group, camera, scene)` (r160 signature; `scene` passed as `targetScene` so light/shadow program keys match the main scene); `renderer.initTexture(mat.map)` on traversed mesh materials; sets only target group visible, parks camera above the arena centre (`0, max(18, half*0.5), half*0.8` looking at origin), saves/restores render target, renders one offscreen frame into `arenaWarmRT`; `finally` restores render target, every group's previous visibility (target's exact `wasVisible`), and camera position/quaternion + `updateMatrixWorld()`. All modifications are inside one synchronous turn so gameplay/render state is identical on return.
- Debug helpers: `variantBuildState()` (`initialBuilt`, `built`, `builtCount`, `warmed`, `queueRemaining`, `warmRemaining`, `stats`), `buildAllVariantsNow()`, `arenaPrebuildPending()`, `pumpArenaNow(force?)` (gates enforced unless `force===true`, debug-only), `warmVariantNow(id)`; `state()` adds `arenaId`/`arenaHalf` (additive fields).

**Decision — HUD dirty-checking (identical DOM output)**
- `updateHUD`: weapon slots cache `_lastActive`, `_lastLocked`, `_lastReloading`, `_lastLockHidden` on each cached slot (the `.slot-lock` `display='none'` write happens once when an owned slot is first seen, same final DOM as before); `#hudShield` display only written when `overshield > 0` changes (`hudShieldShownState`); battery/charge `low`/`crit` toggles gated by module booleans; `damageVignette` `.low` gated by `lastVignetteLowState`; hook dots `.active` gated by `lastLeft/RightHookActiveState`; all caches start `null`/undefined so the first `updateHUD` writes exactly what the old code wrote.
- `updateDashHud`: `ready` class toggle gated by `lastDashReadyState`; `touchDashBtn` `.cooling` gated by `touchDashBtn._lastCooling`; text dirty-check (`lastDashHudTxt`) unchanged.
- `updateEnemyArrow`: nearest-bot selection uses squared 3D distances (`dx²+dy²+dz²`, same metric as the previous `Vector3.distanceTo` loop — not XZ-only, to preserve exact bot choice when vertically separated), thresholds 1600/625 replace 40/25, opacity and transform strings cached on `enemyArrowEl._lastOpaStr` / `_lastTfStr` so style writes happen only on change; hidden/off states only write opacity `'0'` once.
- `drawMinimap`: `MINIMAP_DASH_ARRAY = [4,3]` module constant reused for both `ctx.setLineDash` calls instead of allocating a literal per draw.
- Rejected (from baseline measurements): no prop-geometry/InstancedMesh work, no raycast/spatial-index rewrite, no `currentMoveWish` return-shape change, no physics precision changes, no `positionToast` change.

**Files changed:** `js/main.js`, `README.md`, `AGENTS.md`, `DECISIONS.md` (no `index.html`/CSS changes; nothing committed). This work was restored from the interrupted stash `wip-module24-startup-lazy-partial` on top of the merged "Module 22 procedural animation & game feel" PR (`ee8bc18`/`3e12f6b`) — auto-merge was clean and all animation code (`makeBotAnim`/`updateBotAnimation`/`updatePlayerFeel`/`updateViewModel`/pooled spark+ring FX) is intact.

**Verification**
- `node --check js/main.js && node --check js/changelog.js && python3 -m json.tool levels/arena-variants.json >/dev/null` — exit 0 (`VERIFY_BASIC_OK`); `git diff --check` — clean (`DIFFCHECK_OK`).
- Bench AFTER (`/tmp/opencode/make_bench_copy.mjs` → `/tmp/opencode/sa_bench_after`; `node /tmp/opencode/run_bench5.mjs ... /tmp/opencode/perf5_after.json`; 5 fresh page runs, 0 errors each). BEFORE = `/tmp/opencode/perf5_before.json` (pre-animation-merge baseline measured on `1d475d4`):

| Metric | Before | After |
| --- | --- | --- |
| IIFE init duration (ms) | runs 4088.7 / 2001.4 / 1164.6 / 1253.5 / 1910.2; median **1910.2**, range 1164.6–4088.7 | runs 1482.4 / 1080.3 / 1639.2 / 903.3 / 1094.0; median **1094.0**, range 903.3–1639.2 |
| FCP (ms) | median **1392** (5 samples: 5568/1392/1096/1228/1632) | median **946** of 4 captured samples (984/1640/884/908; run 0 had no FCP paint entry) |
| `firstFrameMem.builtCount` | 6 in all 5 runs | **1** in all 5 runs (`['classic']`) |
| `builds` recorded during init | 6 per run (`classic,foundry,spire,crater,shatter,runbase`; 195–477 ms total build CPU per load) | **1** per run (`classic` only; 69.6–234.4 ms) |
| `updateHUD` avg ms/call (bench try/finally wrapper) | 0.171 / 0.114 / 0.3 / 0.25 / 0.407; median **0.25** | 0.062 / 0.071 / 0.057 / 0.057 / 0.686; median **0.062** (last run is an outlier — frame-time noise under SwiftShader; only the median is compared) |
| `updateDashHud` avg ms/call | median **0.009** | median **0.006** |

  - Caveat: the BEFORE bench file predates the animation merge, so the AFTER startup/HUD numbers also reflect that merged PR's code (animation adds per-frame bot/viewmodel/FX work, so it should not be the source of a reduction). Bench timing on this desktop has high variance; medians are reported.
  - Geometry parity: `diff /tmp/opencode/perf5_before_parity.json /tmp/opencode/perf5_after_parity.json` — **exit 0, zero diff** (all six hashes/meshes/verts/floor repeats/collider/LOS/grapple counts identical: classic `cc623071`, foundry `2a199915`, spire `566cb40d`, crater `0edfd014`, shatter `98a928d2`, runbase `2a7886a1`). `initBuilt` in all 5 bench runs: `initialBuilt ['classic']`, `queueRemaining ['runbase','foundry','spire','crater','shatter']`, `warmRemaining ['classic']`, `buildsInIdle 0`, `lastPumpBlockedReason 'probe'` at capture (pump correctly blocked during the Auto menu probe).
- Custom headless CDP harness `/tmp/opencode/m24_test.mjs` (HTTP 8161, CDP 9348, fresh profile, 640×400, SwiftShader, per-page fresh target + `Page.addScriptToEvaluateOnNewDocument` localStorage seeds, captures CDP exceptions/console errors/`Log.entryAdded`): **67/67 checks passed, 0 exceptions, 0 console errors, 0 page errors**.
  - Initial lazy state: default → `initialBuilt ['classic']`, `builtCount 1`, `state().arenaId 'classic'`/`arenaHalf 30`, mode arena; seeded `scraplineArenaVariant.v1='foundry'` → `initialBuilt ['foundry']`, `builtCount 1`, arena foundry half 40.
  - eastRideStrip containment: found in heap (via `Runtime.queryObjects` on `THREE.Mesh.prototype`, BoxGeometry 0.12×10×12) with `parent === null` in foundry-initial state (never in the global scene); after clicking the classic arena row, classic built on demand (`builtCount 2`, `buildsSyncOnDemand 1`) and the strip's parent is a Group whose parent is the scene and which is visible (classic group), not the Scene.
  - Early-click race: before any idle build `builtCount 1`; synchronous `.arena-row[data-arena="shatter"]` click → arena shatter, `arenaHalf 48`, player reset to spawn z=40, `builtCount 2`, `buildsSyncOnDemand 1`, stable after 3 frames; rapid crater → foundry clicks → final arena foundry, half 40, spawn z=32, `builtCount 4`, `buildsSyncOnDemand 3`; `collisionAudit()` 0 issues on all 5 selectable after ensure-all, `builtCount 6`.
  - Run race: `setMode('run')` right after debug-ready builds `runbase` on demand (`mode 'run'`, active `arenaId 'runbase'`); `collisionAudit()` 0 issues all 5; `bossCandidateCounts()` 6 keys; `setMode('arena')` returns to classic.
  - Pursuit race: `setMode('pursuit')` builds `runbase` (`mode 'pursuit'`, active `arenaId 'runbase'`, route `east`, 2 active guard drones, `bossSpecial.visualsActive 0`); `collisionAudit()` 0 issues.
  - Probe/gameplay safety + idle completion: probe block observed (`lastPumpBlockedReason 'probe'`, `builtCount 1`, `warmed 0`, `buildsInIdle 0`); after probe ends in menu, idle pump starts (after ~5 s: built classic+runbase, warmed classic, `buildsInIdle 1`, `warmsInIdle 1`); hide overlay → gameplay for 1.3 s: built/warmed/`buildsInIdle`/`warmsInIdle` unchanged and `lastPumpBlockedReason 'gameplay'`; re-show overlay → within 0.75 s built 6 (`classic,runbase,foundry,spire,crater,shatter`), warmed 6, queues empty, `buildsInIdle 5`, `warmsInIdle 6`, `buildsSyncOnDemand 0`, active arena still classic.
  - HUD correctness after dirty-checking: initial pulse slot `.locked` + `.slot-lock` visible, pistol `.active`, `#hudShield` display `none`, `#dashState 'DASH READY'` `.ready`, no `.cooling`; `hurtPlayer(50)` → hp 50, `#hudHealth '50'`, `#damageVignette` `.low` false; `hurtPlayer(30)` → hp 20, `.low` true; 7×`forceStreakKill` → overshield 60, `#hudShield '+60'` display `inline`; `hurtPlayer(10)` → overshield 50 (hull stays 20), `'+50'` inline; `dashNow()` → `'DASH 1.1s'`, `.cooling` true, `.ready` false; after ~2.5 s wall → `'DASH READY'`, `.cooling` false, `.ready` true; `hurtPlayer(400)` → dead, overshield 0, `#hudShield` display `none`; respawned after ~4.2 s wall; `cheat('IDKFA')` → pulse `.locked` false, `.slot-lock` display `none`, ammo `30`; click pulse slot → pulse active, pistol inactive, `state().weapon 'pulse'`, `#hudWeapon 'Pulse (30)'`; `#enemyArrow` opacity stayed in `{0,0.5,0.9}`.
  - Collider parity: `collisionAudit()` and `bossCandidateCounts()` JSON captured from the live AFTER page is **identical** (key-for-key, value-for-value) to the same calls on the BEFORE copy `/tmp/opencode/sa_bench_before` — audit 5 keys with 0 issues (colliders 44/41/58/30/33, prop colliders 7/6/2/4/2), boss candidates 6 keys (classic 8/8, foundry 12/4, spire 14/2, crater 8/8, shatter 13/3, runbase 2/14).
- Regression suites (sequential, unmodified): `node /tmp/opencode/m22_test.mjs` — exit 0, all 5 arenas pass (`telegraphMeshesMatch true` each, hp 100→80/82/78/84/82, cleanup `boss null`/`visuals 0`/`state 0`), 0 exceptions/console errors/page errors. `node /tmp/opencode/m23_test.mjs` — exit 0, `passCount 65 / totalChecks 65`, `failed []`, 0 exceptions/console errors/page errors, reload check route `west` + bests intact.
- Untested / caveats: headless SwiftShader only (no real-GPU browser); `updateHUD` timing is noisy on this desktop; the `.slot-lock` display write is still only ever set to `'none'` for owned slots (unchanged legacy behaviour — resetGame does not restore it); battery `.low`/`.crit` class transitions were exercised only indirectly through the unchanged logic (no debug battery setter; HUD transition assertions covered health/vignette/shield/dash/weapon-slot classes); `pumpArenaNow(force)` is debug-only.
