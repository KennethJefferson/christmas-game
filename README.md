# Sleigh Shift

Santa's presents are loose over the village. You have 60 seconds to catch them. Deliver one gift for 100 points or risk the whole bag for 2,500.

## How to Play

Play online via GitHub Pages: https://kennethjefferson.github.io/christmas-game/

Or play offline:

1. Download and unzip the repository, or clone it.
2. Double-click [__solutions/index.html](__solutions/index.html) to open it in a modern desktop browser. Keep the css and js folders beside it. The game runs offline with no server, installation or build tools.
3. Press Space to launch. Stay in the middle for the first present.
4. Change lanes to catch more presents. Press Space to deliver before coal empties your bag. Survive until midnight to deliver the last bag automatically.

## Controls

| Key | Action |
| --- | --- |
| Up and Down arrows or W and S | Shift one lane per press |
| Space | Start, deliver, resume or replay |
| P or Escape | Pause or resume |
| R | Restart immediately |
| M | Toggle all sound |
| N | Toggle music |

## What's in the game

* A snowy pixel village scrolls beneath three flight lanes. Coal closes off more lanes as midnight approaches.
* A gold star protects your bag and your hearts for one hit.
* Each extra gift increases the value of every gift in your bag. The game saves your best score when the browser permits local storage.
* The browser draws every sprite and plays an original bell tune and sound effects.

## Files

| Path | Contents |
| --- | --- |
| `__solutions/index.html` | Game page and controls |
| `__solutions/css/game.css` | Layout and menus |
| `__solutions/js/art.js` | Canvas renderer, pixel lettering and sprites |
| `__solutions/js/audio.js` | Synthesized music and effects |
| `__solutions/js/game.js` | Flight rules, input and scores |

See the [player and presenter guide](Useage.md) and [release notes](Changelog.md).
