# Grapples Fun

A smooth, single-player clone of **Grapples Galore** — a physics-based arena shooter with grappling hook movement.

## Features
- 3D scene built with Three.js (CDN)
- Physics-based player movement (WASD + mouse look)
- **Grapple**: click/tap the wall to attach your "grappling hook" and follow it smoothly like a pendulum
- Simple ragdoll-style falling character
- Smooth, responsive controls

## How to Run
1. Open `index.html` in a browser.
2. Click **Start Game** or press **Enter**.
3. Use **mouse** to look around and **WASD / arrow keys** to move.
4. Hover over or tap the wall (the blue plane at x=10) to grab — you'll be pulled along the surface and swing realistically under gravity.

## Tech Stack
- Three.js (v0.160.0 from CDN)
- HTML5 Canvas
- CSS for UI overlay

## Structure
```
grapples-fun/
├── index.html
├── css/
│   └── style.css
└── js/
    └── main.js
```

## Clone Reference
This is a standalone web project; no build step required. It runs entirely in the browser using the Three.js CDN bundle.
