# Grapples Fun

A first-person robot arena shooter inspired by **Grapples Galore**, built with Three.js.
You pilot a combat chassis with twin grappling hooks against five rival robot units in a
48×48 neon arena. Everything in the game is a robot — no living creatures anywhere.

## How to play

Click **Play** to capture the mouse (pointer lock). **Esc** releases it and pauses.
Adjust mouse sensitivity, FOV, and shadow quality from the settings sliders on the overlay.

### Controls

| Input | Action |
| --- | --- |
| `WASD` / arrow keys | Move (camera-relative) |
| Mouse | Look (pointer lock). Fallbacks when unlocked: middle-drag to look, arrow keys to turn |
| `LMB` / `RMB` | Fire left / right grapple hook (on release, the hook detaches) |
| `Space` | Jump; while hooked, release hooks and hook-boost upward |
| `R` | Release both hooks |
| Hold `F` / `E` / `Shift` | Fire weapon (Pulse auto-fires while held) |
| `1`–`5` | Equip weapon (must be unlocked via pickup first) |
| Mouse wheel | Cycle owned weapons |
| `Q` | Swap back to previous weapon |
| `Esc` | Pause / release pointer lock |

### Weapons

| Weapon | Notes |
| --- | --- |
| Pistol | Infinite ammo, short reload when empty |
| Pulse | Auto-fire while held, 30-round cell (pickup) |
| Shotgun | 7-pellet spread, 8 shells (pickup) |
| Railgun | Heavy single shot, 5 cells (pickup) |
| RPG | Rocket with splash damage — point it at your feet to rocket-jump |

Weapons other than the Pistol are locked until you grab their pickup in the arena
(they respawn 10s after pickup). Ammo is kept per weapon; empty non-infinite weapons
fall back to the Pistol.

### Enemy units (all robots)

Five class-based units with distinct silhouettes, colors, and behavior:

- **Scout** — fast, fragile, aggressive pistol bursts.
- **Juggernaut** — huge, 230 hull, slow shotgun volleys.
- **Sniper** — keeps its distance and telegraphs a rail shot with a red beam; dodge during the charge.
- **Assault** — balanced Pulse-auto unit.
- **Repairer** — periodically repairs the most damaged allied unit (+20 hull, green beam).

The AI leads its targets, fires in disciplined bursts, sidesteps when hit, grapples
between pillars and beams, steers onto jump pads, and keeps separation from allies.
Downed units ragdoll into their component parts, then reboot after a few seconds.

### Grapple charge (the twist)

Every hook shot costs **12 charge** from your battery (100 max). Charge regenerates at
18/s in the air and 30/s on the ground, so hooks are a managed resource — if the battery
runs dry the hook fails with a `CHARGE LOW` warning instead of firing.

### Quests

Eight sequential contracts pay score rewards and track in the quest panel:
Boot Sequence (3 grapples) → Air Superiority (2 airborne kills) → Pad Dream
(2 pad launches) → Scrap Collector (2 pickups) → Juggernaut Down → Long Shot
(railgun kill beyond 22m) → Rocket Surgeon (rocket-jump) → Robot Rampage
(10 total kills). After that: freeplay.

### HUD

Minimap (units, pads, pickups, your heading), quest tracker, killfeed, hitmarker,
damage vignette (also pulses at low hull), hull and charge bars, weapon slots with
ammo, and the classic speed/score readouts — hints in the status line.

## Run

```bash
python3 -m http.server 8000 --directory /home/omar/programming/grapples-fun
# → http://localhost:8000
```

No build step, no package manager. It also works from `file://` and GitHub Pages
(Push is manual; Pages serves the repo root from `main`).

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
- Rendering: ACES tone mapping + sRGB output, one 2048 PCF-soft shadow map
  (toggleable in settings), emissive trim strips and holo rings for the neon look.

## Structure

```
grapples-fun/
├── index.html      # canvas + HUD/overlay DOM contract
├── css/style.css
└── js/main.js      # whole game: physics, bots, weapons, quests, HUD wiring
```
