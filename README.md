# best-spot-the-difference-game-20261216-0400

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/suoyawangluo/best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/suoyawangluo/best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Twinlight Atelier** — a spot-the-difference hunt across six hand-painted scenes. Two near-identical pictures sit side by side, the original and its twin; click either one where they differ. Every find rings both pictures with a marker, the counter tells you how many still hide, and the light is always running out.

## The six scenes

1. **Harbor Dawn** — 7 differences among sails, gulls and a lighthouse.
2. **Lantern Night Market** — 8 differences in string lights, steam and one cat.
3. **Alpine Cabin** — 8 differences in snowfall, woodsmoke and a snowman.
4. **Desert Oasis** — 8 differences around a resting camel and a fox.
5. **The Library Nook** — 9 differences among shelves, a globe and a sleeping cat.
6. **Coral Reef** — 9 differences in the busiest picture of all.

Later scenes hide smaller changes in busier pictures. Scenes unlock in order, earn up to three stars each, and progress is saved between visits.

## How it plays

- **Click either picture** where the twins disagree. A find bursts into sparks, rings both panels and names what changed ("the lighthouse lamp turned blue").
- **Combos**: consecutive finds without a miss raise the score; a wrong click costs 25 points and **4 seconds**.
- **Timer**: each scene is a race against its own clock, with a shrinking light bar and ticking final seconds. Run out and the missed differences are ringed in red so you can study them.
- **Hints** (H): three per scene; one rings a hiding place on both pictures.
- **Magnifier lens** (Z): a brass-rimmed lens follows the mouse at 1.9× zoom for the smallest details.
- **Keyboard**: arrow keys move a crosshair (Tab switches picture), Enter marks, P pauses, M mutes. Number keys pick a scene from the menu.
- All art is drawn in code on canvas and all sound is synthesised with WebAudio — no image or audio files, no network request.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser. No build step; `game/` is plain static files.

## Hand-in

`main.ts` copies `game/` and `screenshots/` to `/output` and writes `dossier.json` with the kit's vendored `buildDossier`, verifying the output by reading it back. Local check:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
