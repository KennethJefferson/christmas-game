# Sleigh Shift

Santa has one minute to recover gifts above the village. Switch lanes, avoid coal and choose when to deliver. A full bag pays five times the base rate. Stars protect one collision. Three unprotected hits end the run.

## Architecture

Open `__solutions/index.html` directly. The page and css/game.css hold the controls and overlays. Under js/, art.js draws the village and sprites, audio.js owns Web Audio, and game.js handles the simulation, input, score storage and frame loop.

## Verification

Check every script with Node, scan for network and module dependencies, resolve every page link and inspect the staged diff. In Chrome open the local file, inspect the title and flight, exercise controls, scoring, damage, both endings and replay. Check for browser errors and verify the best score after reload.
