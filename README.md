# Scrapline Arena

A first-person robot arena shooter inspired by **Grapples Galore**, built with Three.js.
You pilot a combat chassis with twin grappling hooks against three rival robot units in a
48×48 neon arena. Everything in the game is a robot — no living creatures anywhere.

## How to play

Pick a mode card on the overlay — **Arena Combat** (default) or **Gauntlet Run** (below) —
then click **Play** to capture the mouse (pointer lock); the overlay only hides once the lock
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
| `Space` | Jump; while hooked, release and hook-boost upward keeping swing momentum. **Hold** Space to bunny-hop on landing |
| `C` / `Ctrl` (hold) | Slide while grounded and moving fast: lower camera, less friction, 35% accel |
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

### Arena fairness & onboarding

New players get a fair start: bots won't open fire until you act (move, grapple, or
shoot) or 6s pass, and after you respawn there's a short suppression window (the
Sniper also waits 2.5s+). Hull regenerates +12/s after 5s without damage. The Pulse
pickup now sits on a low yellow crate right ahead of spawn — walk into the yellow
cube to unlock it; locked weapon keys flash where that weapon lives. The hint line
above the crosshair always tells you what LMB will do (grapple / fire / charge-low),
bots show little hull bars when damaged, and the pause screen resumes with your
score, current quest progress, and best arena score. Sensitivity/FOV/Easy-controls
choices persist across visits (`scraplineSettings.v1`); arena best score persists
under `scraplineArenaBest.v1`.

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

### Gauntlet Run

A timed factory course over the same arena (pick the **Gauntlet Run** card, then Play).
**There are no enemies in run mode by design** — it's a time trial. **Hooks are free**
— no charge cost, battery pinned at 100% — and you start with every weapon unlocked.
Bots and pickups are hidden; instead, shoot the four orange **husk cores** scattered
along the route: big glowing cubes in dark cap frames with a vertical light beacon
(30 hull each; a kill while moving fast flings you forward with a speed surge). Cores
can't be grappled — they're targets, not anchors.

Route (6 checkpoint rings, only the current ring counts): **Pad Launch → Beam Swing →
Pillar Slalom → Center Platform → North Perch → Core Gate (finish)**. The current ring
has a magenta light column and a HUD arrow points you toward it; the minimap shows the
numbered rings on a dashed route line plus orange core squares. The timer starts on
your first move, hook, shot, or touch-stick push, and freezes while paused. Each split
shows its delta against your best. Get properly stuck (grounded, near-stationary, far
from the next ring after the first checkpoint, past 5s) and you'll get a warning toast,
then reboot to your last ring moving toward the next one — the **first reboot is free**,
later ones add **+3s**; the clock keeps running.

Finish grades: **S** under 45s with all 4 cores, **A** under 60s, **B** under 85s, else
**C** (the results card explains the gap to the next grade, e.g. an S blocked by cores).
Best time + splits persist in `localStorage` under `scraplineGauntletBest.v1`.
The HUD shows timer, `RING n/6 · label · distance`, last split, cores n/4, and best.
Press **R twice quickly** mid-run to restart (single **R** on the results screen);
the results card offers **Run Again (R)** or **Arena Mode**. Speed also kicks your
FOV out a little in run mode.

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

### Low-end quality tiers

The overlay **Quality** select (`Auto` / `High` / `Balanced` / `Low`, default Auto)
drives adaptive tiers; **Auto is recommended** on unknown hardware. Auto detects your
machine at load (CPU cores, memory, coarse pointer/mobile, GPU renderer) and the
governor then steps down if frame times sag (avg <42 fps per 2s check, >4s between
steps) through `High → Balanced → Low → Low emergency (0.75×)`, and back up after
3 straight checks above 57 fps (never above your detected/preference cap). Manual
tiers pin exactly that tier and disable the governor. The **shadows checkbox** only
matters in Auto: unchecked caps Auto at Balanced and forces shadows off; in manual
tiers the select wins and the checkbox is ignored. Choice + resolved tier persist in
`localStorage` (`scraplineQuality.v1`); the status line shows e.g. `Balanced · 1.25x`.

| Tier | Pixel ratio | Shadows | Bot cast shadow | Fog far | HUD/minimap rate |
| --- | --- | --- | --- | --- | --- |
| High | ≤1.5 | on (1024) | yes | 110 | 0.08s / 0.10s |
| Balanced | ≤1.25 | on | no | 90 | 0.12s / 0.15s |
| Low | ≤1.0 | off | no | 70 | 0.20s / 0.25s |
| Low emergency | ≤0.75 | off | no | 70 | 0.20s / 0.25s |

Note: antialiasing and shadow-map *size* are init-time renderer settings and do
**not** change when tiers switch — tiers change pixel ratio, shadow casting on/off,
camera far plane, fog distance, and update rates only. (If you switch to Low
mid-session you'll see `· restart for full Low` — antialias was already created.)

Older Safari without pointer lock: if the lock request is missing or fails, the game
drops into a drag-look fallback automatically (hold middle mouse or use arrow keys to
look; everything else plays the same). In Auto, a short menu frame probe at launch can
also nudge the starting tier down on very slow devices, and paused menus render at a
reduced rate on Balanced/Low to save battery.

## Structure

```
scrapline-arena/
├── index.html      # canvas + HUD/overlay DOM contract
├── css/style.css
└── js/main.js      # whole game: physics, bots, weapons, quests, HUD wiring
```
