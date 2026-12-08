# Scrapline Arena — agent notes

First-person pointer-lock robot arena shooter (static three.js, no build/tests/package.json).
Player + all 5 enemy units are robots; no living creatures. Files: `index.html`, `css/style.css`, `js/main.js`, `README.md`.

## Run / deploy
- Local: `python3 -m http.server 8000 --directory /home/omar/programming/scrapline-arena` → http://localhost:8000
- GitHub Pages: deploy from branch `main`, root `/`. Push is manual (no remote configured yet).
- Verify: `node --check js/main.js` (exit 0 = parses; no test suite — don't invent one).

## Gotchas
- **three.js is global UMD r160, not a module.** Classic script from jsDelivr; `js/main.js` uses global `THREE`. No `import`/`type="module"` — breaks. Past r160 requires ES modules + importmap (UMD removed).
- **Headless screenshots need WebGL flags** or the canvas is black: `chromium --headless --no-sandbox --use-angle=swiftshader --enable-unsafe-swiftshader --window-size=1280,800 --virtual-time-budget=8000 --screenshot=...`. Harmless DBus noise + one r150+ deprecation console warning expected. To screenshot gameplay HUD, serve a patched COPY with a `setTimeout` script hiding `#overlay`, never patch shipped files for this.
- Canvas: `index.html` provides `<canvas id="gameCanvas">`; `main.js` passes it to the renderer. Don't append a second canvas.
- All new-HUD DOM lookups in `main.js` are null-guarded — keep them that way.

## Code shape (js/main.js, single IIFE, ES5 `var`)
- Entry: `applySettingsFromDOM(); resize(); updateQuestHUD(); updateHUD(); requestAnimationFrame(animate)` at the bottom.
- Player is first-person pointer-lock (yaw/pitch on camera, `rotation.order='YXZ'`); viewmodel is a robot arm-cannon attached to camera. Unlocked fallbacks: middle-drag look, arrow-key turn.
- Hooks release on pointer-lock loss / blur / tab-hide. Enemy bolts collide with AABB colliders (no shooting through walls). Sniper telegraphs then hitscans.
- Bots: 6-part robot meshes (chassis, visor head, shoulder pod, cannon arm, 2 treads) with `parts[]` ragdoll; per-class stats in `BOT_CLASSES`. Keep spawn lanes clear when adding colliders.
- Rendering: `SRGBColorSpace`, ACES exposure 1.22, hemisphere 1.05 / dir 1.15, one 2048 PCF-soft shadow map (±32 camera). Quality toggle flips `dirLight.castShadow` only — flipping `renderer.shadowMap.enabled` at runtime needs material recompiles.

## Constants (keep in sync)
- Arena: `ARENA_HALF=24` (48×48), `WALL_HEIGHT=14`, floor y=0, fog 42→110, bg `0x14182e`.
- Movement: gravity −24, jump 10.5, ground/air accel 72/28. Jump pad boost 22.
- Grapple: `MAX_HOOK_DIST=45`, pull 38, reel 14, hook-jump boost 9.5. **Charge: cost 12/hook, 100 max, regen 18/s air / 30/s grounded.**
- Weapons (`WEAPONS`/`WEAPON_ORDER` pistol,pulse,shotgun,railgun,rpg): pistol inf+reload; pulse auto 0.09cd/12dmg/30; shotgun 7×18; railgun 95; rpg 85 splash 7.5 (rocket-jump self-knockback). Non-pistol weapons gated by `ownedWeapons` pickups (respawn 10s); ammo stored per weapon in `ammoStore`.
- Quests: `QUESTS` chain of 8 in `js/main.js` (`stats` object), sequential, rewards 25–150 score.

## HUD DOM contract (index.html owns these ids; main.js guards nulls)
`#minimap` (140×140), `#questPanel/#questTitle/#questDesc/#questProgressText/#questProgressFill/#questReward`, `#killfeed`, `#toast` (.show), `#hitmarker` (.show), `#damageVignette` (style.opacity + .low), `#healthFill`, `#batteryFill`, `#weaponSlots .weapon-slot[data-weapon]` with `.slot-ammo`, `#sensRange/#sensVal`, `#fovRange/#fovVal`, `#qualityToggle`. Legacy: `#hudHealth/#hudWeapon/#hudSpeed/#hudScore`, `#status`, `#crosshair`, `.hook-dot.left/.right`, `#overlay`, `#playBtn`, `#menuBtn`, `#gameCanvas`.
- Settings semantics: sens slider value ≤6 = multiplier ×0.0024 base sens; >6 treated as percent-style (≥50 → /100, else /50). FOV slider <3 = multiplier of 78, else degrees (clamped 55–120).

## Conventions
- Plain JS, ES5-ish `var`, no transpiler. CSS lives in `css/style.css`; keep `.arena { height: calc(100vh - 4rem) }` so the canvas sits below the fixed header.
