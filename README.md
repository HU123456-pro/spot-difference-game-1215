# The Twin Lanterns — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/HU123456-pro/spot-difference-game-1215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/HU123456-pro/spot-difference-game-1215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Entry for the make.fun bounty **"Make the best spot the difference game"** ($100 prize pool, top 50 share).

Two twin pictures hang side by side like a pair of festival lanterns — but seven
things changed between them. Find every difference before the lantern clock burns
down.

## How to play

Open `game/index.html` in a desktop browser (or serve the folder with any static
server). No network, no build step, no assets — every scene is drawn live with
canvas primitives and every sound is synthesized with WebAudio.

- **Click either picture** where something changed. Found differences get a gold
  ring and tick on both twins, and the counter shows how many remain.
- **Four scenes**: Lantern Festival → The Bakery → Market Day → Harbor Dusk,
  each with 7 differences and a shrinking clock (180s → 150s).
- **Combo scoring**: consecutive finds multiply points up to ×5; a wrong click
  resets the combo and burns 5 seconds.
- **Hints** (button or `H` key) circle one hiding place for −40 points.
- Keys `1`–`4` jump between scenes. Finish a scene for a time bonus; run out of
  time and the game lists what was still hiding.

## What's inside

- `game/index.html` — page, HUD (found / remaining / time / score / combo), timer bar
- `game/src/scenes.js` — procedural art: lanterns, cats, boats, cakes, owls… and
  the 28 differences (each drawn two ways)
- `game/src/main.js` — click judging, combo, hints, scene flow, synth sound effects
- `main.ts` — Node entry that prints the dossier summary
- `screenshots/` — real renders of the game mid-play

Original idea, art, names and sounds; MIT licensed.
