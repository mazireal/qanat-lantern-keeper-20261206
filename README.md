# Qanat Lantern Keeper — Light 12 Lamps, Free 4 Sluices, Solve the 3-Clue Chain Before Dawn

[![make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/mazireal/qanat-lantern-keeper-20261206/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/mazireal/qanat-lantern-keeper-20261206/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A point-and-click adventure about a Persian qanat water road at dusk. The lower lamps have gone dark, and the water crew needs a lit path home. Measure the flow with Keeper Nima's copper cup, read the fenjaan water-clock bowl, return the cup to earn a stamped clay seal, then light **12 lamps**, free **4 sluices**, solve the **3-clue chain** (Sara's tablet, the bowl's minute, the kiln's ash) to set the mosaic dial to **7-2-3**, and collect **20 witness marks** before dawn. Apprentice Sara remembers whether you brought her a clean reed wick, and five cold lamps only wake to a struck flint from the old kiln.

## How to play

- Click a glowing hotspot; the keeper walks to it and acts at once.
- Use the verb bar — **Look**, **Use**, **Talk**, **Give** — or select an inventory object and click where it belongs.
- Puzzles follow the story, not trial and error: oil before wick, a filled cup before the bowl, a returned cup before the seal, the bowl's safe minute before any sluice wheel, three clues before the mosaic dial, and the dial before the east sluice.
- Keeper Nima remembers whether you returned his cup; Apprentice Sara remembers whether you brought her a wick. The dawn bell only rings when every lamp answers, every sluice runs clear, and the dial reads 7-2-3.
- The dawn receipt itemizes lamps, sluices, clues, the dial, witness marks, hints, clicks, time used, time left, and final score.

## How to run

```bash
node serve.ts --port 8080
```

Then open `http://localhost:8080`. The game is static files under `game/` and also opens directly from `game/index.html` in a desktop browser, offline.

## Structure

- `game/src/state.js` — game state, inventory, scoring, quest ledger.
- `game/src/scenes.js` — scene and hotspot definitions.
- `game/src/dialogue.js` — Keeper Nima's dialogue and look text.
- `game/src/puzzles.js` — verb handling and puzzle rules.
- `game/src/render.js` — painted canvas scenes, characters, hotspots, particles.
- `game/src/audio.js` — WebAudio clicks, chimes, water, and the dawn bell.
- `game/src/shots.js` — deterministic staged states for screenshots.
- `game/src/main.js` — input, walking, HUD sync, and the frame loop.
- `main.ts` — hand-in program: copies `game/` and `screenshots/` to the output directory and writes the dossier.
