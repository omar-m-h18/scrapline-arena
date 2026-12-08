# Scrapline Arena

A first-person robot arena shooter inspired by **Grapples Galore**, built with Three.js.
You pilot a combat chassis with twin grappling hooks against three rival robot units in a
48×48 neon arena. Everything in the game is a robot — no living creatures anywhere.

## How to play

Click **Play** to capture the mouse (pointer lock); the overlay only hides once the lock
is confirmed. **Esc** releases the lock, shows the overlay, and **really pauses** the
simulation (the scene still renders, but nothing moves). Settings on the overlay:
mouse sensitivity, FOV, shadow quality, and **Easy controls** (smart click, on by default).

### Controls

| Input | Action |
| --- | --- |
| `WASD` / arrow keys | Move (camera-relative) |
| Mouse | Look (pointer lock). Fallbacks when unlocked: middle-drag to look, arrow keys to turn |
| `LMB` (Easy on) | **Smart click:** grapple if a world surface is in range under the crosshair, otherwise fire |
| `LMB` (Easy off) | Always left grapple hook (legacy) |
| Hold `LMB` / `F` / `E` / `Shift` | Hold-to-fire for **all** weapons (cooldown gates the rate) |
| `RMB` | Right grapple hook (always) |
| Release `LMB`/`RMB` | Detach that hook |
| `Space` | Jump; while hooked, release hooks and hook-boost upward |
| `R` | Release both hooks |
| `1`–`5` | Equip weapon (must be unlocked via pickup first) |
| Mouse wheel | Cycle owned weapons |
| `Q` | Swap back to previous weapon (skips it if its ammo is empty) |
| `Esc` | Pause / release pointer lock |

The crosshair turns **red over a live bot** (`target-bot`) and green when a grapple target
is in range; the hint line under the crosshair tells you what LMB will do right now
("LMB fire · RMB grapple" vs. the grapple prompt vs. legacy mode).

### Touch controls

On touch devices a virtual stick (left), drag-to-look on the canvas, and three buttons
appear: **GRAPPLE** (smart click — grapples or fires), **FIRE** (hold to keep firing),
and **JUMP** (jump / hook-boost).

### Weapons

| Weapon | Notes |
| --- | --- |
| Pistol | Infinite ammo, short reload when empty (reload pauses if you swap away and resumes when you swap back) |
| Pulse | Fast auto-fire while held, 30-round cell (pickup) |
| Shotgun | 7-pellet spread, 8 shells (pickup) |
| Railgun | Heavy single shot, 5 cells (pickup) |
| RPG | Rocket with splash damage — point it at your feet to rocket-jump |

Weapons other than the Pistol are locked until you grab their pickup in the arena
(they respawn 10s after pickup). Ammo is kept per weapon; empty non-infinite weapons
fall back to the Pistol.

### Enemy units (all robots, 3-unit roster)

- **Juggernaut** — huge, 230 hull, slow shotgun volleys. Spawns at (12, −12).
- **Sniper** — keeps its distance (20m) and telegraphs a rail shot with a red beam
  for 0.5s; dodge during the charge. Spawns on the center platform.
- **Assault** — balanced Pulse-auto unit. Spawns at (−14, 8).

The AI leads its targets, fires in disciplined bursts (only with line-of-sight),
sidesteps when hit, grapples between pillars and beams, steers onto jump pads, and
keeps separation from allies. Downed units ragdoll into their component parts, then
reboot after a few seconds. (A Repairer class + heal logic exists in code but is not
currently fielded.)

### Grapple charge (the twist)

Every hook shot costs **12 charge** from your battery (100 max). Charge regenerates at
18/s in the air and 30/s on the ground, so hooks are a managed resource — if the battery
runs dry the hook fails with a `CHARGE LOW` warning instead of firing. Hooks can also
attach to (and drag) robot units, tracking the exact body part you hit.

### Quests

Eight sequential contracts pay score rewards and track in the quest panel:
Boot Sequence (3 grapples) → Air Superiority (2 airborne kills) → Pad Dream
(2 pad launches) → Scrap Collector (2 pickups) → Juggernaut Down → Long Shot
(railgun kill beyond 22m) → Rocket Surgeon (rocket-jump) → Robot Rampage
(10 total kills). After that: freeplay.

### HUD

Minimap (units, pads, pickups, your heading), quest tracker, killfeed, hitmarker,
damage vignette (also pulses at low hull), hull and charge bars, weapon slots with
ammo, speed/score readouts, and a contextual control hint.

## Run

```bash
python3 -m http.server 8000 --directory /home/omar/programming/scrapline-arena
# → http://localhost:8000
```

No build step, no package manager. It also works from `file://` and GitHub Pages
(push is manual; Pages serves the repo root from `main`).

## Verify

```bash
node --check js/main.js   # exit 0 = parses (no test suite exists)
```

Headless screenshot (WebGL needs SwiftShader flags or the canvas renders black):

```bash
chromium --headless --no-sandbox --use-angle=swiftshader --enable-unsafe-swiftshader \
  --window-size=1280,800 --virtual-time-budget=8000 \
  --screenshot=/tmp/opencode/gf.png http://localhost:8000/
```

## Tech / gotchas

- Three.js **r160 UMD** via CDN as a classic script; `js/main.js` uses the global
  `THREE`. Do **not** add `import`/`type="module"` — UMD builds were removed after
  r160, so upgrading Three requires switching to ES modules + importmap.
- Plain ES5-style JS (`var`, single IIFE), no transpiler.
- Rendering/perf: ACES tone mapping + sRGB output, one 1024 PCF-soft shadow map
  (toggleable in settings), pixel-ratio cap 1.5, and pooled projectiles/effects
  (shared geometries, ~32 slots per pool — no per-shot allocation).

## Structure

```
scrapline-arena/
├── index.html      # canvas + HUD/overlay DOM contract
├── css/style.css
└── js/main.js      # whole game: physics, bots, weapons, quests, HUD wiring
```
