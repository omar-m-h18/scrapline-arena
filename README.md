# Scrapline Arena

A first-person robot arena shooter inspired by **Grapples Galore**, built with Three.js.
You pilot a combat chassis with twin grappling hooks against three rival robot units in a
neon robot arena. Everything in the game is a robot — no living creatures anywhere.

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
| Hold `LMB` / `F` / `E` / right `Shift` | Hold-to-fire for **all** weapons (cooldown gates the rate) |
| `RMB` | Right grapple hook (always) |
| Release `LMB`/`RMB` | Detach that hook |
| `Space` | Jump; while hooked, release and hook-boost upward keeping swing momentum. **Hold** Space to bunny-hop on landing |
| `C` / `Ctrl` (hold) | Slide while grounded and moving fast: lower camera, less friction, 35% accel |
| `Shift` (left, rebindable) | **Dash** — 24 m/s burst in your move direction (or facing direction when standing still), 0.16 s long, 1.2 s cooldown; cancels hooks/slide and bypasses damping during the burst. Works in Arena, Gauntlet and Pursuit |
| `R` | Release both hooks |
| `1`–`8` | Equip weapon (normal weapons must be unlocked via pickup first; 7/8 are the secret weapons) |
| Mouse wheel | Cycle owned weapons |
| `Q` | Swap back to previous weapon (skips it if its ammo is empty) |
| Hold `Tab` | Live scoreboard / match status (Scrap Race, Gauntlet Run, Training) |
| `M` | Toggle procedural sound effects on/off (syncs overlay checkbox) |
| `V` | Toggle first-person / third-person camera (also a settings checkbox) |
| `Esc` | Pause / release pointer lock — press `Esc` again in the pause menu to resume |

The crosshair turns **red over a live bot** (`target-bot`) and green when a grapple target
is in range.

### Touch controls

On touch devices a floating virtual stick (left), drag-to-look on the canvas, and six
buttons appear: **GRAPPLE** (smart click — grapples or fires), **FIRE** (hold to keep firing),
**JUMP** (jump / hook-boost), **SLIDE**, **DASH** (dims while on cooldown), and **SWAP**.

### Weapons

| Weapon | Notes |
| --- | --- |
| Pistol | Infinite ammo, 2.2s reload when empty (reload pauses if you swap away and resumes when you swap back) |
| Pulse | Fast auto-fire while held, 30-round cell (pickup) |
| Shotgun | 7-pellet spread, 8 shells (pickup) |
| Railgun | Heavy single shot, 5 cells (pickup) |
| RPG | Rocket with splash damage — point it at your feet to rocket-jump |
| Arc Lance | Chain zap (pickup, key 6): arcs bonus damage to the nearest other unit near the hit point, 6 cells per pickup |
| Golden Scrapper (secret, key 7) | Infinite-ammo hitscan pistol, 55 damage per shot — hidden gold crate or cheat `GOLD` |
| Party Popper (secret, key 8) | 9-pellet pink spread cannon, 10 shots — hidden pink crate or cheat `PARTY` |

Weapons other than the Pistol are locked until you grab their pickup in the arena — the
floating miniature gun icons on the platforms. They respawn 25s after pickup. Ammo is kept per weapon; empty non-infinite weapons
fall back to the Pistol.

**Boss drop reward:** downing the boss in Arena Combat drops either a regular weapon from the
pool above (full ammo, claimed permanently) or a **temporary superweapon** — the **Minigun**
(240 rounds of rapid fire, 12 s) or the **Siege Rail** (10 heavy piercing rounds with a small
splash, 12 s). Drops expire after 25 s (they blink for the last 5 s). A superweapon shows its
countdown in the weapon readout (`Minigun (240) · 12s`) and reverts to your previous weapon
when the timer runs out or the last round is fired.

**Boss escalation:** after its entrance cutscene the arena boss grows every 10–12 s (up to
5 stacks): each step raises max hull and heals the gain, increases damage and move speed,
and scales its body/slam radius. The boss bar shows `×N`, and a toast/killfeed announces
each escalation. Floor spike patches (orange danger rings, 8 damage + knockback on a short
tick) are scattered on open floors across all five arenas; bots ignore them.

**Boss signature specials:** every arena boss also has one arena-specific attack on top of
its radial slam and shotgun bursts. It unlocks once the boss reaches phase 2 (second phase
bar) **or** its first escalation stack (`×1`), and each cast is announced in the killfeed
(`BOSS SPECIAL — NAME`), a toast, and the boss bar hint:

| Boss (Arena) | Special | Telegraph and counter |
| --- | --- | --- |
| Scrap Tyrant (Salvage Yard) | **Bull Charge** | A red lane band tracks you for ~0.55 s then locks for ~0.4 s; sidestep the lane before the boss dashes down it (~30 m/s for 0.55 s) — walls stop the charge. |
| Mill Hammer (Steel Mill) | **Molten Eruption** | Four molten rings mark the floor (one on you, three offset around you) and detonate in sequence at 0.95/1.35/1.75/2.15 s; leave the rings (the blast reaches ~4.5 m up). |
| Rig Warden (Offshore Rig) | **Rail Lance** | A thin tracking beam locks on you for the final ~0.4 s of a 1.15 s wind-up, then fires an instant hitscan line; sidestep the locked line or break line of sight — solid walls stop it. |
| Quarry Colossus (Quarry Pit) | **Seismic Ring** | A ground ring pulses at the boss's feet for 1 s, then an expanding shockwave rolls outward at 17 m/s to 26 m; jump over it (or stand on a raised deck) — it only hits low targets. |
| Viaduct Monarch (Viaduct Demolition) | **Monarch Fan** | Three fan lines track you then lock for ~0.3 s, followed by two waves 0.32 s apart of seven pooled bolts in a ±30° horizontal fan; sidestep the fan or use cover. |

### Arenas

Pick an arena on the overlay before Play (Arena Combat only; Gauntlet Run always uses
the Salvage Yard layout its courses are built on). Your pick persists across visits.
Each arena has its own authored blockout (colliders, spawn points, pads, pickups, bot spawns)
and realistic theme. Solid props (containers, cabins, tanks, silos, boulders, machinery) are
real colliders. Gauntlet Run and Pursuit Escape always use a separate frozen base layout
(`levels/run-base-variant.json`), so arena layouts are independent of the courses.

| Arena | Size | Notes |
| --- | --- | --- |
| Salvage Yard | 60×60 | Bespoke auto-salvage layout — entry container gates, crusher shed (roof pickup), car-cube piles, scrap-bale stack, gantry crane spanning the north yard, compactor hall, yard office (55m hook range). |
| Steel Mill | 80×80 | Bespoke furnace hall — 13×18×13 blast furnace with a y=6 charging catwalk ring, twin brick chimneys, ladle bay (roof pickup), ingot stacks, rolling mill line, control pulpit (62m hook range). |
| Offshore Rig | 88×88 | Grounded steel-deck rig yard (solid textured floor, painted lane/hazard markings) — spawn bay → approach deck → west spur → supply deck → pipe bridge → pipe deck (racks) → flush bridge → drill floor (derrick + rig housing) → flush bridge → process deck; stair route up to the helideck; accommodation deck + bridge; decks on floor-rooted legs, flare tower + pedestal crane standing on the deck floor (66m hook range). |
| Quarry Pit | 76×76 | Bespoke terraced quarry — crusher house + hopper (roof pickup), conveyor gantry, rock bench tiers (1.5 m / 3.0 m), three 12 m rock pillars, loading ramp, site magazine (58m hook range). |
| Viaduct Demolition | 96×96 | Grounded twin-viaduct works on a solid concrete floor with painted road/perimeter/hazard markings — spawn apron + plaza, rubble climb, west and east highway decks on piers, two girder bridges, dropped broken span, jersey barriers, wrecking crane (70m hook range). |

Movement is deliberately a touch slower than a pure speedrun feel: gravity is gentler
in Arena Combat, jumps arc slower, and grapple pull/reel are toned down so swings stay
readable. Gauntlet Run uses the calmer grapple tuning adopted on main (pull 26 / reel 9 / boost 7.2) with its own fast ground-cruise movement.

### Arena fairness & onboarding

New players get a fair start: bots won't open fire until you act (move, grapple, or
shoot) or 6s pass, and after you respawn there's a short suppression window (the
Sniper also waits 2.5s+). Hull regenerates +12/s after 5s without damage. The Pulse
pickup now sits on a low yellow crate right ahead of spawn — walk into the yellow
floating icon to unlock it; locked weapon keys flash where that weapon lives.
Bots show little hull bars when damaged, and the pause screen resumes with your
score, current Scrap Race progress, and best arena score. Sensitivity/FOV/Easy-controls
choices persist across visits (`scraplineSettings.v1`); arena best score persists
under `scraplineArenaBest.v1`.

### Training & winning the match

First time? Hit **TRAINING** on the overlay for a live 9-step arena tutorial
(move, grapple, swing-boost, dual hook, shoot, pickup, slide, wall-kick,
contracts) with a guiding beacon and arrow — bots can't attack during the
early steps. Arena mode has a goal now: the **Scrap Race** (see below).

### Enemy units (all robots, 3-unit roster)

Stats below are the **Normal** skill baseline; Robot skill scales lead, burst pause, damage, bolt speed, spread and Sniper timing.

- **Juggernaut** — tracked demolition UGV (wide low hull, roll cage, hazard stripes, amber beacon), huge, 180 hull, slow shotgun volleys. Spawns at (12, −12).
- **Sniper** — quadruped recon walker (graphite body, four legs, tall sensor mast with violet optics, long rail barrel); keeps its distance (23m) and telegraphs a rail shot with a red beam
  for 0.85s; dodge during the charge. Spawns on the center platform.
- **Assault** — humanoid security patrol android (high-vis yellow armour over a dark frame, visor slit, compact carbine); balanced Pulse-auto unit, 120 hull. Spawns at (−14, 8).

The AI leads its targets, fires in disciplined bursts (only with line-of-sight),
strafes beside your aim while firing (flipping direction when hit; the Sniper
relocates after each shot, and units hunt your last known position when they lose
sight of you), grapples between pillars and beams, steers onto jump pads, and
keeps separation from allies. Downed units ragdoll into their component parts, then
reboot after a few seconds. (A Repairer class + heal logic exists in code but is not
currently fielded.)

### Grapple charge (the twist)

Every hook shot costs **12 charge** from your battery (100 max). Charge regenerates at
18/s in the air and 30/s on the ground, so hooks are a managed resource — if the battery
runs dry the hook fails with a `CHARGE LOW` warning instead of firing. Hooks can also
attach to (and drag) robot units, tracking the exact body part you hit.

### Scrap Race (arena goal)

Arena mode is a race to a scrap target locked in at match start by robot
skill: **Casual** first to 100 (units +15 when you go down), **Normal**
first to 200 (+30), **Expert** first to 200 (+45). Destroying a unit pays
+10 scrap (Juggernaut +15) plus a one-time +5 style bonus for a true air
kill (rising, airborne, not bot-hooked) or a >22m railgun kill. Changing
robot skill mid-match applies next match. First side to the target wins
the match screen (your scrap, unit scrap, kills, reboots, time); then keep
playing free-for-all or run it back. The race bars sit top-center;
the **compass** strip shows cardinal direction, rival units (class-colored
diamonds), unowned weapons, and pads, and an **enemy arrow** points at
the nearest off-screen bot. (The old 8-contract quest chain has been removed.)

### Gauntlet Run

A timed factory course over the same arena (pick the **Gauntlet Run** card, choose a
course, then Play). **There are no rival bots in run mode** — it's a time trial against
one **sentry** per course. **Hooks are free** — no charge cost, battery pinned at 100%,
weapons never run dry — and you start with every weapon unlocked. Bots and pickups are
hidden; bring speed, not damage.

Three long courses (pick on the overlay course select). They run entirely in the sky —
start decks, beams, towers and small perches — and **cannot be walked**: every gap
needs a grapple swing, a pad launch, or a parkour hop. **Touching the factory floor
downs your unit**: after a short redeploy you restart at the last ring you passed
(+3s, counted in your final graded time and ring splits; free in Practice).

- **Swing Shift** — pad launch off the start deck, beam swings, tower tops, rim run.
- **Slide Line** — low slide-lane perches and long hops around the pit.
- **Perch Protocol** — perimeter towers, fin kick, diagonal beam, high finish.

Each course has 10 rings (only the current counts; the finish ring is generous), 3
glowing orange **husk cores** (big emissive cubes in dark cap frames with light
beacons — targets, never grappleable; kills while moving surge you forward), and one
**sentry** that tracks you, telegraphs with a charging visor, and fires scramble bolts:
getting hit slows you down instead of damaging hull. The current ring has a magenta
light column, a HUD arrow points you to it, and the minimap shows the numbered route,
cores, and sentry. Movement is tuned for a balanced ~16 m/s cruise: stronger ground/
air accel, gentle air damping with an anti-backpedal guard, wall-jumps (Space against
a wall), coyote time + jump buffering, hold-Space bhop, and slide exits that keep
speed. The timer starts on your first move, hook, shot, or stick push, and freezes
while paused. Get properly stuck and you **recall free** to your last ring (warning
toast first, no time penalty — press **R** any time to restart instantly).

Finish grades are per course (MVP Room 01 S<13s / A<18 / B<28; Room 02 Long Shot S<20 / A<28 / B<42; sky courses Swing Shift S<30 / A<45 / B<70, Slide Line S<28 / A<42 / B<65, Perch Protocol S<34 / A<52 / B<80) and **S also needs all 3 cores plus
the sentry down**. Per-course bests, grades, and splits persist under
`scraplineGauntletV5.v1` (a legacy v1 best, if you have one, shows as OLD COURSE
BEST). The results card shows splits per ring, targets, grade with the gap to the
next, and your total grade summed across all non-training courses. Speed also kicks your FOV out in run mode.

Turn on **Practice** (overlay) to learn a course with no clock: your first
move still sets the run going (stuck-recall and splits work), but the graded
clock never runs — splits and the results card show your activity time
instead, finishes don't save bests or unlock floors, coach tips call out
each section, and the sentry telegraphs slower and shoots softer. First-ever
timed runs get the same per-ring tips. Turn Practice off to chase grades.

The speed cluster shows live **FPS** (from the quality governor's frame-time
estimate) and **PING** (same-origin HEAD poll every 2s, measured queue-free via
Performance Resource Timing — `responseEnd − startTime` of the `?ping=` entry —
with median-of-3 smoothing; shows — on timeout/offline). Ping is informational
only: graphics decisions never read it.
Mid-match restart: **Esc** frees the cursor for the overlay's restart button
(two-click confirm), the header RESTART button confirms the same way, or
double-tap **Backspace** (rebindable) without leaving the game.

Old-PC note: when a weak GPU is detected at load, Auto starts at **Low** with
antialiasing off (decided before the renderer is created), regardless of other
medium signals. Manually picking a higher tier re-enables AA only after a page
restart.

### Wallriding (Gauntlet)

Hit a wall at speed while airborne and you ride it: gravity mostly lets go,
you stick to the surface, and **SPACE** kicks you off it (one kick per wall
contact; re-riding the same wall immediately needs more speed). Ride lines
are marked with cyan edge strips, the HUD shows WALLRIDE, and Perch
Protocol's first ring is an east-wall ride. Wallriding is Gauntlet-only
(plus the tutorial step that teaches it).

### Accessibility & controls

Rebind movement/jump/slide/fire/grapple/prev-weapon keys in the overlay's
**Keys** section (physical key codes — works on AZERTY; arrows always work;
E/right Shift also fire, Ctrl also slides). Scale the whole HUD 50–200% in
settings. **Reduced motion** kills FOV kick and softens recoil/shake;
screen shake can be toggled separately. Gamepad: left stick move, right
stick look, RT hold to fire, LT/RB grapples, A jump (hold to bhop), X slide,
Y next weapon, LB dash, Start pauses. Touch gets a floating stick (appears where you
touch in the lower-left) plus GRAPPLE/FIRE/JUMP/SLIDE/DASH/SWAP buttons.
Dash also lives on the keyboard (`Shift`, rebindable).

Rings are numbered and sequenced: only the current ring is bright (with a
beacon column and a dashed guide line from spawn), future rings are faint
ghosts, passed rings turn green. An edge marker points at the next ring
when it's off-screen.

**B0 Training Bay** is the first floor: five verb gates (slide → pad →
grapple → wallride → core+exit), untimed, each gate only opens when you
actually do the move — the coach line tells you what's missing.

### MVP baseline (current Gauntlet)

Room 01: sprint north from spawn, hurdle the low block, ride the SE pad
up, grapple north across the gap, wallride the east wall, and drop through
the glowing EXIT door in the NE corner (S <13s / A <18 / B <28). Room 02 Long Shot mirrors Room 01 in the west room: same straight lane,
harder execution — hurdle, grapple up to a perch block, wallride the west
liner north over a jut block, then drop to the exit straight ahead
(S <20 / A <28 / B <42). The NW pad offers an optional boost line; the
ground line always works. First move starts the timer, **R** restarts instantly, falling far
from the line recalls you to spawn free; clearing Room 01 unlocks Room 02.
The full gauntlet now runs as one tower in the order Room 01 → Room 02 →
B0 Training Bay → the three sky courses (`STAGE_ORDER=[4,5,3,0,1,2]`).

### Pursuit Escape (2nd gauntlet mode)

A no-death escape run inside a real factory room: two spider drones guard
the EXIT door from the start, and more wake up behind you the deeper you
run (pool of 5, dead drones respawn behind you after 6s). Drones never
damage your hull — a hit **scrambles your speed** (velocity ×0.25 plus a
knock sideways/up), so the chase is about keeping momentum, not staying
alive. Shoot them (60 HP — two pistol hits) or outrun their 7.5 m/s hunt
and 1.4s-cooldown lunges. Grappling a drone anchors you to it (heavy: no
tug). Practice leaves them dormant statues (still shootable). Time starts
on first move and the run ends at the EXIT ring; **R** restarts the active
route instantly.

Two routes are pickable from the menu — the route rows (`#pursuitRouteList`)
show only in Pursuit mode, the choice persists in `scraplinePursuitRoute.v1`,
and each route keeps its own best time in a separate localStorage key:

| Route | Room / lane | Exit | Grades S/A/B | Waves (z threshold → spawns) | Best key |
| --- | --- | --- | --- | --- | --- |
| **EAST EXTRACTION** (`east`, default) | Room 01 east bay — spawn (12.5, 1.05, 17), clear lane north over the hurdle to the NE exit | (20, 3, −18), r 3.2 | <16s / <24s / <40s | z &lt; 4 → 2 drones; z &lt; −8 → 1 drone | `scraplinePursuitBest.v1` (legacy key; old bests preserved) |
| **WEST LONG HALL** (`west`) | Room 02 west bay — spawn (−19.5, 1.05, 17), same clear lane over the low hurdle, around the mid-lane block, past the west-wall jut to the exit | (−19.5, 3, −18), r 3.2 | <20s / <28s / <42s | z &lt; 4 → 2 drones; z &lt; −8 → 1 drone | `scraplinePursuitBestWest.v1` |

Each route cuts through two sector checkpoints placed along the natural
lane (east: MID YARD → DOOR APPROACH; west: MID LANE → DOOR APPROACH).
Crossing one shows `S1 LABEL · 0:04.12` in the run-split pill
(`.split-good`, ~2.2s) and records the elapsed time (graded clock, or the
activity clock in practice); the results card lists both sector splits
(unreached sectors show `—`). Finishing one route never touches the other
route's best. The scoreboard shows the active route name,
`SECTORS n/2 · EXIT/ESCAPED`, drones down and the route's best. Clicking a
route row in the open menu switches/restarts that route without dropping
the overlay into the sim.

### Building stages (Gauntlet)

The gauntlet is one tower climbed in order: **Room 01 → Room 02 Long Shot →
B0 Training Bay → Swing Shift → Slide Line → Perch Protocol**
(`STAGE_ORDER=[4,5,3,0,1,2]`). Each floor is a
physical room — partition walls rise around the course when you enter it,
so you race inside one factory bay. Clearing a floor (timed finish)
unlocks the next; practice laps never unlock. The course select shows
locked floors and marks your next floor, and the tower strip tracks
progress. Grapple tuning in Gauntlet now matches the calmer arena values
(pull 26, reel 9, release boost 7.2, tangential ×0.20/cap 3.5, hooked soft
cap 22 m/s) — ground cruise speed is unchanged.

### HUD & Audio

Minimap (units, pads, pickups, your heading), Scrap Race tracker, killfeed, hitmarker,
damage vignette (also pulses at low hull), directional damage arc (`#damageDirection`) +
brief last-hit attribution pill (`#lastHitBadge`), hold-`Tab` live scoreboard (`#scoreboard`
with per-unit down/scrapped-you counters, leading-side emphasis, low-hull row tint, and
Gauntlet/Training views), hull and charge bars, weapon slots with ammo, speed/score readouts,
and a contextual control hint.

Procedural WebAudio sound effects (no external audio files, and no music) cover weapon
shots, grapple launch/attach and player damage, plus synthesized event cues: dash whoosh,
jump, landing, quiet footsteps, pickups, boss drop, secret-crate sparkle, cheat confirms,
boss incoming/landing/phase/slam, multi-kill, Watchdog Drone, mortar incoming/impact,
Aegis power-up, overshield deflect, spike clang, win/lose and respawn. Toggle with
**Sound effects** in settings or `M` (`scraplineSfx.v1`). Arena grapple physics are tuned
calmer for controllable swings while Gauntlet Run keeps its faster speedrun grapple tuning.

## Run

```bash
python3 -m http.server 8000   # run from the repo root
# → http://localhost:8000
```

No build step, no package manager. It also works from `file://` and GitHub Pages
(push is manual; Pages serves the repo root from `main`).

### Performance lab branch

`perf/smooth-arena` is kept as a long-lived performance lab: profiling runs, the F3/F4
overlay and match report (`js/perf.js`), dynamic-resolution tuning and risky perf
experiments live there first. Normal features land on `main`; validated lab work is
fast-forwarded/merged into `main`, and after new `main` commits the lab branch is
merged up to date (`git checkout perf/smooth-arena && git merge main`). GitHub Pages
deploys from `main`; re-pointing Pages at `perf/smooth-arena` is the emergency rollback.

### Lazy arenas, idle prebuild & HUD dirty-checking (Module 24)

Startup builds only the selected arena (`scraplineArenaVariant.v1`, default
Salvage Yard); the other variants are built one per idle tick while the menu is
paused and GPU-warmed offscreen (`renderer.compile` + a 64×64 offscreen render).
Background work never runs during gameplay, the Auto menu probe, a boss cutscene,
while dead, or with the overlay hidden, and every arena pick / Gauntlet Run /
Pursuit entry builds its variant synchronously on demand if the idle queue has not
reached it yet. The per-frame HUD updates only dirty-checked classes/styles/text.
Debug helpers: `ScraplineDebug.variantBuildState()`, `buildAllVariantsNow()`,
`arenaPrebuildPending()`, `pumpArenaNow(force?)`, `warmVariantNow(id)`.

## Verify

```bash
node --check js/main.js && node --check js/changelog.js \
  && python3 -m json.tool levels/arena-variants.json >/dev/null \
  && python3 -m json.tool levels/run-base-variant.json >/dev/null \
  && python3 -m json.tool weapons.json >/dev/null
# exit 0 = parses (no test suite exists); js/perf.js lives only on perf/smooth-arena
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

### Low-end quality tiers & the Auto director

The overlay **Quality** select (`Auto` / `High` / `Balanced` / `Low`, default Auto)
drives adaptive tiers; **Auto is recommended** on unknown hardware. Auto is a small
"director" that measures instead of fingerprinting: static signals are weak priors
only, and decisions come from measured frame times.

- **Detection (weak prior).** Before the renderer exists, Auto samples coarse
  signals (device memory, CPU cores, coarse pointer/mobile, GPU renderer class).
  Any **weak-GPU vote ⇒ Low** start regardless of medium votes; an unknown/masked
  GPU starts at most Balanced, never High. AA is off when the detected tier is Low
  or any weak vote fired.
- **Menu probe v2.** In Auto, a short probe renders real frames from the spawn
  view (>=40 rendered frames after 10 warmup, with a slow yaw sweep). It uses
  mean + p90 frame ms with **no fps inflation**: effective fps <30 ⇒ Low,
  30–45 ⇒ one notch below detected, >45 ⇒ detected stands.
- **Runtime governor (Auto only).** Raw wall-clock frame times feed a 1s-window
  EMA. It steps down below 42fps (2s cooldown), fast-paths below 25fps, jumps to
  Low/Low075 below 18fps, and a **fast lane** steps immediately after ~10
  consecutive frames under 30fps (plus drift/longtask signals). It steps back up
  only after sustained >57fps, one rung at a time — and **never above the session
  floor** (the worst tier reached this session, minus one rung), so Auto cannot
  bounce between menu and combat tiers. Manual tiers pin exactly that tier and
  disable the governor, except Manual High keeps its Balanced safety floor
  (2 evaluations <30fps ⇒ Balanced). The **shadows checkbox** only matters in
  Auto: unchecked caps Auto at Balanced and forces shadows off.
- **Learning (local only, no telemetry).** Director history persists in
  `localStorage` under `scraplineDirector.v1`
  (`{detectedTier, lastGoodTier, lastResolvedTier, lastSessionMedianFps, manualMode}`).
  Auto starts at the worse of detected / probe / lastGoodTier, so a machine that
  ended last session at Low starts at Low. The legacy `scraplineQuality.v1`
  ({mode,resolved,detected}) is still read for migration. **Reset Auto learning**
  (next to the Quality select) removes `scraplineDirector.v1`, resets
  `scraplineQuality.v1` to `{mode:'auto'}`, and reloads the page so detection and
  the menu probe re-run cleanly — reload is used because AA/shadow decisions are
  init-time renderer settings.

| Tier | Pixel ratio | Shadows | Bot cast shadow | Fog far | HUD/minimap rate |
| --- | --- | --- | --- | --- | --- |
| High | ≤1.5 | on (1024) | yes | 110 | 0.08s / 0.10s |
| Balanced | ≤1.25 | on (512) | no | 90 | 0.12s / 0.14s |
| Low | ≤1.0 | off | no | 70 | 0.16s / 0.20s |
| Low emergency | ≤0.75 | off | no | 70 | 0.20s / 0.25s |

HUD/minimap (and crosshair) rates are tiered per `QUALITY_TIERS` above — they differ
by tier. Note: antialiasing and shadow-map *size* are init-time
renderer settings and do **not** change when tiers switch — tiers change pixel
ratio, shadow casting on/off, camera far plane, fog distance, and update rates
only. (If you switch to Low mid-session you'll see `· restart for full Low` —
antialias was already created.) Balanced uses a 512px shadow map; Low swaps arena
bodies/floor/bot hulls to cheap Lambert materials (and hides the fill light).
Every governor step toasts `Quality → {label} · {ratio}x` and updates the HUD chip.
Your last tier choice wins over the menu default on reload. In Auto, paused menus
render at a reduced rate on Balanced/Low to save battery.

### Robot skill (difficulty)

The **Robot skill** select picks Casual / Normal (default) / Expert movement of the
same three bots: Casual bots lead less, pause longer between bursts, hit softer,
spread more, and the Sniper takes longer to fire; Expert tightens aim (lead up to
0.75 on Assault), shortens pauses, and grows burst sizes. Normal is the tuned
baseline in the table above (Juggernaut 180 hull shotgun volleys; Assault 120 hull
pulse bursts; Sniper 90 hull with a 0.85s telegraph). Changes apply when a bot next
reboots — mid-burst behavior never mutates — and persist under
`scraplineDifficulty.v1`.

### Secret weapons, cheat codes & killstreak rewards (v0.22)

- **Secret weapon crates** — each arena hides two glowing crates on high landmarks: the gold crate unlocks the **Golden Scrapper** (infinite-ammo high-damage pistol, slot 7); the pink crate unlocks the **Party Popper** (9-pellet pink cannon, slot 8). Crates can be found by grappling up or granted by cheat codes.
- **Cheat codes** (typed letters, arena gameplay only, 2.5 s between keys; a cheated match is flagged and does not save arena best scores): `GOLD` → Golden Scrapper, `PARTY` → Party Popper, `IDDQD` → 20 s invulnerability, `IDKFA` → all six normal weapons with full ammo, Konami `↑ ↑ ↓ ↓ ← → ← → B A` → Golden Age (all weapons + both secrets).
- **Killstreak rewards** (consecutive kills in one life — the counter resets the instant the player dies, together with any active drone, mortar shells, Aegis shield or overdrive, so rewards only work if earned without dying): 3 kills → **Watchdog Drone** (orbits the player 18 s, auto-fires weak bolts at the nearest bot); 5 kills → **Mortar Strike** (three telegraphed shells on bot positions, 55 dmg, 5.5 m blast, bots only); 7 kills → **Aegis Overdrive** (12 s 60-point overshield absorbed before hull + faster fire-rate). Every +3 kills after 7 relaunches the drone. The right-hand HUD panel shows `STREAK`, the next tier, and active reward timers; streak-reward kills do not advance the streak.

### Dash & sound effects (v0.23)

- **Dash** — press `Shift` (rebindable under Settings → Keyboard) for a short 24 m/s directional burst (WASD/strafe direction, or facing direction when standing still); 1.2 s cooldown. Usable in area, gauntlet and pursuit; releases active hooks, cancels slide, skips air/ground damping during the burst. The SPEED HUD stat shows `DASH READY` / `DASH n.ns`.
- **Event sound effects** — all synthesized with the Web Audio oscillators/noise (no music assets, no music, no musical beds): dash whoosh, jump, landing thud, quiet footsteps, weapon/boss-drop/secret pickups, secret-crate sparkle, cheat confirm beeps, boss incoming horn, boss landing thud, boss phase/growth surge, boss slam boom, multi-kill blip, Watchdog Drone deploy, mortar incoming whistle + impact, Aegis power-up, overshield deflect ping, spike clang, win/lose sweeps and respawn whoosh. Throttled per event name; respects SFX mute (M / Settings).

### Procedural animation & game feel (v0.24)

- **First-person feel** — stride head-bob tied to real ground speed, landing eye dip + pooled dust ring/sparks on hard landings, strafe camera roll, dash kick (roll + FOV pulse + cyan ring/sparks), jump-pad launch burst (ring + sparks), and a shared FOV pulse layered onto arena FOV plus Gauntlet Run / Pursuit targets. Everything additive is gated by Settings → Reduce motion.
- **Viewmodel** — spring recoil per shot (heavier for shotgun/railgun/RPG), look-lag sway, stride bob + breathing, strafe lean, reload tilt, weapon-equip raise. Reduce motion scales the kick down and removes camera bob/dip/roll.
- **Robot animation** — bots ease into facing instead of snapping, with class-specific gaits: Assault humanoids stride with counter-swinging arms, Snipers rock on four legs and hunker during the laser telegraph, tracked Juggernauts/bosses/escorts rock their pods and crawl glowing tread lugs. All classes aim their heads at the player, kick back when firing, flinch/roll when hit, tuck limbs in the air, squash on landing (with a dust ring), idle-sway and lean into motion; boss growth scale applies on top.
- **Hook energy** — attached ropes show three energy beads streaming from palm to anchor, a tension shimmer/thickening, a pulsing tip and attach sparks. Beads and pulsing hide under Reduce motion.
- **Pooled FX budget** — sparks and flat shock rings are pooled (`sparkPool`, `ringPool`) and recycled through the existing FX list; low/performance tiers cap bursts to 2 sparks while key-event rings still emit. No new assets, libraries, or build step; no gameplay or balance changes.

## Structure

```
scrapline-arena/
├── index.html      # canvas + HUD/overlay DOM contract, changelog modal
├── css/style.css
├── js/main.js      # whole game: physics, bots, bosses, weapons, modes, HUD wiring
├── js/changelog.js # changelog modal open/close
├── levels/arena-variants.json   # 5 selectable arenas (blocks, props, spikes, egg crates, boss growth)
├── levels/run-base-variant.json # frozen run/pursuit base layout
├── weapons.json    # normal, boss super and secret weapons
├── README.md / AGENTS.md / DECISIONS.md
```
