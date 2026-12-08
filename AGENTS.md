# Scrapline Arena — agent notes

First-person pointer-lock robot arena shooter (static three.js, no build/tests/package.json).
Player + 3 enemy robot units (Juggernaut/Sniper/Assault); no living creatures. Files: `index.html`, `css/style.css`, `js/main.js`, `README.md`.

## Run / deploy
- Local: `python3 -m http.server 8000 --directory /home/omar/programming/scrapline-arena` → http://localhost:8000
- GitHub Pages: deploy from branch `main`, root `/`. Push is manual (no remote configured yet).
- Verify: `node --check js/main.js` (exit 0 = parses; no test suite — don't invent one).

## Gotchas
- **three.js is global UMD r160, not a module.** Classic script from jsDelivr; `js/main.js` uses global `THREE`. No `import`/`type="module"` — breaks. Past r160 requires ES modules + importmap (UMD removed).
- **Headless screenshots need WebGL flags** or the canvas is black: `chromium --headless --no-sandbox --use-angle=swiftshader --enable-unsafe-swiftshader --window-size=1280,800 --virtual-time-budget=8000 --screenshot=...`. Harmless DBus noise + one r150+ deprecation console warning expected. To screenshot gameplay HUD, serve a patched COPY with a `setTimeout` script hiding `#overlay`, never patch shipped files for this.
- Canvas: `index.html` provides `<canvas id="gameCanvas">`; `main.js` passes it to the renderer. Don't append a second canvas.
- All HUD DOM lookups in `main.js` are null-guarded — keep them that way.

## Code shape (js/main.js, single IIFE, ES5 `var`)
- Entry: `applySettingsFromDOM(); resize(); updateQuestHUD(); updateHUD(); requestAnimationFrame(animate)` at the bottom.
- **Pause:** `paused` = overlay visible (recomputed per frame). While paused, `animate()` only renders — no simulation. Overlay hides ONLY on `pointerlockchange` locked; `pointerlockerror` re-shows it. Unlocked canvas mousedown requests lock and returns (no grapple/battery spend). Key/mouse/touch actions are gated while paused.
- **Smart click:** one `centreHit()` helper (first alive hit from camera centre) drives hooks (`shootHook` accepts a precomputed hit), crosshair (12.5 Hz), and Easy-mode LMB: world surface in range → `shootHook(0, hit)`, else hold-to-fire via `mouseFiring`. Easy OFF = legacy LMB hook. Hold-to-fire applies to ALL weapons while `mouseFiring || heldFiring || touchFiring`. `#easyControlsToggle` (checked default) + `#controlHint` text updated at crosshair tick; crosshair gets `.target-bot` over live bots.
- Player is first-person pointer-lock (yaw/pitch on camera, `rotation.order='YXZ'`); viewmodel is a robot arm-cannon. Unlocked fallbacks: middle-drag look, arrow-key turn, canvas touch-drag look.
- Hooks release on pointer-lock loss / blur / tab-hide. Bot-attached hooks store part mesh + local point (`worldToLocal`, recomputed via `localToWorld` per frame) so rotation/scale track. Enemy bolts collide with AABB colliders; bots only start bursts with `hasLOS()` to the predicted aim point.
- Bots: 6-part robot meshes (chassis, visor head, shoulder pod, cannon arm, 2 treads) with `parts[]` ragdoll; per-class stats in `BOT_CLASSES` (3 entries: Juggernaut, Sniper, Assault; Repairer heal code retained, not fielded). Keep spawn lanes clear when adding colliders.
- **Pools:** bolts/rockets/tracers/explosions are pooled (~32 slots each, shared geometries, per-slot materials only where opacity animates). No `new SphereGeometry/MeshBasicMaterial` in spawn paths — acquire via `poolAcquire`. `resetPools()` in `resetGame`.
- Rendering: `SRGBColorSpace`, ACES exposure 1.22, hemisphere 1.05 / dir 1.15, one **1024** PCF-soft shadow map (±32 camera), pixelRatio cap **1.5**. Quality toggle flips `dirLight.castShadow` only — flipping `renderer.shadowMap.enabled` at runtime needs material recompiles.
- Touch: first `touchstart` adds `body.touch-ui`; `#touchStick` drag → knob transform + `touchMoveX/Y` blended into movement before normalize; `.touch-btn[data-touch=grapple|fire|jump]` reuse `smartClick`/`touchFiring`/`doJumpOrBoost` (same helper as Space).
- **Gauntlet Run** (`gameMode`: `'arena'|'run'`, `body.run-mode`): timed course, free hooks (cost check + drain skipped at the `shootHook` site, battery HUD pinned 100%), all weapons owned, bots/pickups hidden + skipped in updates/minimap, quest panel hidden by CSS. Route = `RUN_CPS` (6 rings, only current registers, 2.6m 3D pass radius); splits record `runTime+runPenalty`; stuck-reboot after 2s grounded/slow/>8m from next CP (+3s). Timer starts on first move key or hook shot; R restarts (handled before the paused gate). Husk cores (`huskCores`, `coreRef`, NOT grapple targets — merged into `weaponTargets` for fire/centreHit) die to `damageCore` (hitscan + RPG splash), speed-surge on kill. Finish → results card (`.show` also pauses), best saved to `localStorage` key `scraplineGauntletBest.v1`. Movement upgrades (both modes): tangential hook-release boost, C/Ctrl slide (damping exemption, accel ×0.35, eye −0.28 lerped), hold-Space bhop, shotgun self-impulse −3.2; run-only speed FOV kick off `settingsFov`.

## Constants (keep in sync)
- Arena: `ARENA_HALF=24` (48×48), `WALL_HEIGHT=14`, floor y=0, fog 42→110, bg `0x14182e`.
- Movement: gravity −24, jump 10.5, ground/air accel 72/28. Jump pad boost 22.
- Grapple: `MAX_HOOK_DIST=45`, pull 38, reel 14, hook-jump boost 9.5. **Charge: cost 12/hook, 100 max, regen 18/s air / 30/s grounded.**
- Weapons (`WEAPONS`/`WEAPON_ORDER` pistol,pulse,shotgun,railgun,rpg): pistol inf+reload (reload persists across equip); pulse 0.09cd/12dmg/30; shotgun 7×18; railgun 95; rpg 85 splash 7.5 (rocket-jump self-knockback, segment-sampled collision, LOS-gated splash). Non-pistol weapons gated by `ownedWeapons` pickups (respawn 10s); ammo stored per weapon in `ammoStore`; Q-prev skips empty non-infinite weapons.
- Quests: `QUESTS` chain of 8 in `js/main.js` (`stats` object), sequential (while-loop multi-advance), rewards 25–150 score.
- Gauntlet: grade thresholds S<45s+4 cores / A<60s / B<85s (`GRADE_*_TIME`), penalty `RUN_PENALTY_SECS=3`, best key `scraplineGauntletBest.v1`, core HP 30, checkpoint pass radius 2.6.
- Quality tiers (`QUALITY_TIERS`/`QUALITY_LADDER` high→balanced→low→low075): caps 1.5/1.25/1.0/0.75, shadows on/on/off/off, bot-part castShadow t/f/f/f, fogFar 110/90/70/70, far 220/180/140/140, crosshairRate .08/.12/.20/.20, minimapRate .10/.15/.25/.25. Storage key `scraplineQuality.v1` `{mode,resolved}`. Governor (auto only): 2s eval, step down <42fps avg EMA, step up >57fps ×3, >4s cooldown, cap = detected tier (checkbox unchecked in auto also caps at balanced + forces shadows off). Manual tiers never governed. Antialias/shadow-map-size are init-time only (AA read from saved resolved tier at renderer creation; switching to Low mid-session appends `· restart for full Low`).
- Menu probe (auto only): first 75 paused rAF frames (skip 15 warmup, median dt) → <30fps drops initial tier one notch (floor low), <20fps forces low. Paused render decimation: balanced/low/low075 render every 3rd rAF while paused (probe still timestamps every rAF; resize forces a render).
- Pointer-lock fallback: no `requestPointerLock` (incl. webkit attempt), rejected, errored, or no lock within ~600ms → `lockFallback` (overlay hidden, sim runs, middle-drag/arrows/touch look, status explains). Real lock acquisition clears it; Esc from a real lock still pauses via overlay.
- Bot LOS cache: burst/sniper starts use `botHasLOS` (150ms TTL per bot); heal LOS stays uncached.
- Bot spawns: Juggernaut (12,1.5,−12), Sniper (0,7.5,0), Assault (−14,1.5,8) — `BOT_SPAWNS` order must match `BOT_CLASSES`.

## HUD DOM contract (index.html owns these ids; main.js guards nulls)
`#minimap` (140×140), `#questPanel/#questTitle/#questDesc/#questProgressText/#questProgressFill/#questReward`, `#killfeed`, `#toast` (.show), `#hitmarker` (.show), `#damageVignette` (style.opacity + .low), `#healthFill`, `#batteryFill`, `#weaponSlots .weapon-slot[data-weapon]` with `.slot-ammo` (cached once at init in `cachedWeaponSlots`), `#sensRange/#sensVal`, `#fovRange/#fovVal`, `#qualityToggle`, `#qualitySelect` (auto|high|balanced|low) + `#qualityStatus`, `#easyControlsToggle`, `#controlHint`, `#touchControls/#touchStick/#touchStickKnob`, `.touch-btn[data-touch]`, `#modeArenaBtn/#modeRunBtn` (.active), `#runHud` (`#runTimer #runCheckpoint #runSplit #runCores #runBest`, shown via `body.run-mode`), `#runResults` (.show) with `#runResultTime/#runResultGrade/#runResultCores/#runResultBest/#runRetryBtn/#runArenaBtn`. Legacy: `#hudHealth/#hudWeapon/#hudSpeed/#hudScore`, `#status`, `#crosshair` (+ `.in-range`/`.target-bot`), `.hook-dot.left/.right`, `#overlay`, `#playBtn`, `#menuBtn`, `#gameCanvas`.
- Settings semantics (direct, clamped): sens slider = multiplier (0.2–3.5) × 0.0024 base sens; FOV slider = degrees (55–120).

## Conventions
- Plain JS, ES5-ish `var`, no transpiler. CSS lives in `css/style.css`; keep `.arena { height: calc(100vh - 4rem) }` so the canvas sits below the fixed header.
