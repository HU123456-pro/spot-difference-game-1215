# The Twin Lanterns — Spot the Difference

An original spot-the-difference game that plays offline in a desktop
browser from its own static files. Six hand-drawn picture-book scenes —
Lantern Harbour, The Corner Bakery, Marigold Garden, Moonvale Station,
The Old Library and the Lantern Night Market — each paired with a twin
picture that lies in 8–10 places: missing props, new arrivals,
repainted details and signs that changed their minds.

## How to play

- Click a difference on **either** picture. Found differences get a gold
  ring and tick on both pictures; the HUD always shows found / remaining.
- Beat the fog: each level has a timer (95–120 s). Wrong clicks cost
  5 seconds. Fast consecutive finds build a combo bonus.
- 3 hints per level (pink ring), pause, restart, level select with star
  ratings, time and hint bonuses, and a campaign finish after level 6.
- Keyboard play: arrow keys move the lantern reticle, Tab switches
  picture, Enter marks, H = hint, P = pause, R = restart.
- Original canvas art and WebAudio chimes; no libraries, no network.

## Run it

Serve `game/` with any static server (`node serve.ts`, then open
http://localhost:8080), or hand the entry in with `node main.ts`
(`MAKEFUN_OUTPUT_DIR=out node main.ts` locally), which copies `game/`
and `screenshots/` to the output and writes `dossier.json` with the
vendored make.fun library. Screenshot poses: `?shot=play|bakery|market|win`.

MIT licensed. Built for the make.fun spot-the-difference bounty ($100) —
six levels, no dependencies, works fully offline.

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/HU123456-pro/spot-difference-game-1215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/HU123456-pro/spot-difference-game-1215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
