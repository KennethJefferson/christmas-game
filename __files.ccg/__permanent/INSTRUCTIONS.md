# Task Instructions: Surprise 2D Christmas Game

## Goal & Creative Direction

Build a surprise, genuinely fun, visually polished **2D Christmas game** using multi-file **HTML, CSS, and JavaScript** that runs completely offline without any server, Node runtime, or build step. Anyone should be able to double-click `__solutions/index.html` (via `file://`) in a modern desktop browser and play immediately.

This repository is **public** on GitHub and will be demoed live tonight at a Zoom Christmas-game meetup — make it immediately readable, charming, responsive, and memorable!

- **Dimension:** Strictly **2D** (you may optionally use subtle 2D depth cues like parallax layers, perspective snow, or soft cast shadows, while keeping core gameplay crisp 2D).
- **Surprise:** Invent an original, memorable Christmas game title, premise, core mechanic, and cohesive festive art direction. Avoid generic reskins or placeholder slop — give it real character, tactile controls, risk-reward tension, and replayability.

## Non-Negotiable Portability & `file://` Rules

All playable game files MUST live under `__solutions/` (entry point `__solutions/index.html`, stylesheets under `__solutions/css/`, scripts under `__solutions/js/`).

1. **NO `<script type="module">`!** ES modules fail over `file://` due to browser CORS restrictions. Use classic `<script defer src="js/..."></script>` tags in dependency order, sharing one clean namespace object on `window` (e.g., `window.ChristmasGame = window.ChristmasGame || {};`).
2. **NO `fetch()` or `XMLHttpRequest`** to load local files or assets (blocked over `file://`). Embed any level/sprite/audio definitions directly in JS files.
3. **NO external CDNs, Google Fonts, external images, or external audio files.** Everything (graphics, typography stacks, particles, sound effects, music) must work 100% offline.
4. **Safe `localStorage`:** Wrap all `localStorage.getItem` / `localStorage.setItem` calls in `try { ... } catch (_) {}` so restricted `file://` contexts never throw.
5. **Web Audio API:** Initialize `AudioContext` only after the first user gesture (click or keydown) and provide an easy-to-find mute/music toggle in the UI.

## Quality & Polish Bar

- **Rendering:** Crisp HiDPI (`window.devicePixelRatio`) responsive HTML5 2D Canvas, smooth `requestAnimationFrame` loop with `dt` clamping (e.g., `Math.min(dt, 0.05)`) so tab-switching never breaks physics.
- **Visuals & Juice:** Rich winter/holiday color palette, layered atmospheric background, expressive procedural 2D art/animations, particles, screen shake/hitstop/easing, floating score/combo popups, and clear visual feedback for danger, collectibles, and power-ups.
- **Audio:** Procedural Web Audio sound effects (pickups, boosts, hazards, combo chimes, festive jingles) and an optional toggleable holiday background melody.
- **Game Flow & Controls:**
  - Attractive animated title screen showing the game title, premise, and crystal-clear controls at a glance.
  - Responsive keyboard controls (and optional mouse/touch controls where helpful).
  - Escalating difficulty, waves, or stages with meaningful risk-reward choices, score/combo multiplier, and persisted best score.
  - Pause (`P` or `Escape`), instant restart (`R`), mute toggle (`M`), and a satisfying Victory / Game Over screen with stats and quick replay.

## Repository Layout & Hygiene (Public Repo)

Follow the engineering principles in `.fm/PLAYBOOKS.md`.

- **Do NOT edit** `Agents.md`, `CLAUDE.md`, `treehouse.toml`, or `.no-mistakes.yaml`.
- **Keep `.fm/` out of git** (it is already in `.git/info/exclude`). Never commit `.fm/` or temporary files.
- **Workflow & Planning Docs:**
  - Update `__workflows/PLAN.md` with the game's title, concept, mechanics, file architecture, and verification checks.
  - Append dated settled decisions (including your chosen game title and core concept) under `## Decisions` in `__workflows/route.md`.
- **Root Shipping Docs (required before PR):**
  - `README.md`: Game title, catchy description, key features, controls table, file structure, and clear **"How to Play"** instructions explaining that opening `__solutions/index.html` directly in any modern browser works with zero server or build tools.
  - `Useage.md`: Detailed player & presenter guide (controls, mechanics, scoring, difficulty/tips, troubleshooting audio/browser).
  - `Changelog.md`: Initial release notes (`v1.0.0`) summarizing what was built.
- **Public Repo Hygiene:** Never include secrets, API keys, local user paths (like `C:\Users\...`), or AI co-author trailers (`Co-authored-by:`) in any file or commit message.

## Self-Verification & Delivery (PR only — DO NOT merge)

Before committing:
1. Run `node --check <file>` on every `.js` file under `__solutions/` and confirm zero syntax errors.
2. Inspect all files under `__solutions/` and confirm:
   - Zero occurrences of `type="module"`.
   - Zero occurrences of `fetch(` or `XMLHttpRequest`.
   - Zero external `http://` or `https://` asset/CDN references in `__solutions/`.
   - Every `<link href="...">` and `<script src="...">` in `__solutions/index.html` resolves to a real relative file inside `__solutions/`.
3. If a headless browser (e.g., Playwright or Edge/Chrome) is available, verify opening `__solutions/index.html` via `file://` produces zero console/page errors and renders the canvas cleanly; otherwise state clearly what checks you ran.
4. Commit all work cleanly on branch `fm/christmas-game-build` (no AI co-author trailers), push to `origin`, and open a Pull Request targeting `master`:
   ```sh
   gh pr create --base master --head fm/christmas-game-build --title "..." --body "..."
   ```
5. **Do NOT merge the PR.**
6. As your final action, write a single status line to `.fm/STATUS.txt`:
   - On success:
     `done <PR-URL> <short-commit-hash> <Game Title — one-sentence summary>`
   - If blocked:
     `blocked <concrete reason>`
