# mountain-calls-roguelike

[![make.fun · u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890](https://make.fun/badge/u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890.svg)](https://make.fun/bounty/u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890)
[![rank](https://make.fun/badge/u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890/emberworks-lab/mountain-calls-roguelike/rank.svg)](https://make.fun/bounty/u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890)
[![reward](https://make.fun/badge/u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890/emberworks-lab/mountain-calls-roguelike/reward.svg)](https://make.fun/bounty/u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890)

When the Mountain Calls — an original ASCII roguelike in a single offline
HTML file. One `@` adventurer crosses nine seeded regions of a mountain
pass on keyboard turns. Each seed sets exactly one quest — recover the
Sun Relic Ω, break the Bell Curse †, or drive out the Beast B — with a
true clue pointing north-east. Gear found in the pass opens the way:
rope & pitons climb cliffs, ember boots cross lava, a sun lantern lights
the dark shrine, a frost cloak walks the blizzard wall. Every foe
telegraphs its next move in red tiles, so an ordinary encounter is a real
choice: step out of the line, brace and trade, strike first, or throw a
stone and lure the beast away; every choice button prices itself against
the current board (knockback into lava +5, incoming 2 → take 1 braced,
beasts a stone will pull). Gear gates wear their gear's colour — red
warning when the needed gear is missing, highlighted open once found.
Wayside shrines † heal once per region and a broken bridge ╪ crosses
the Saddle lava. Settle the quest and the pass changes behind you —
blue-grey storm, heavier snow and rockfall, a shrinking light — for
the walk home. Death
ends the run and reports its outcome with a grade (S/A/B/C) and score.
Five foe kinds telegraph differently — wolf lunge, goat charge, bandit
bolt, wraith drain, and the storm raven hopping the diagonal. Each
region carries a landmark (cairn gate, windmill ruin, frozen lake,
summit flag, vault arch). Sound is synthesized in WebAudio (hits,
gear arpeggios, region bells; M mutes), particles and footprints mark
the fight, and touch gets swipe plus an on-screen d-pad with
fit-to-window scaling. A title menu opens the game (seed and quest
preview, shuffle, sound), a How-to-play page explains the red tiles
and gear gates, Esc pauses with resume / restart / quit-to-menu, and
region crossings fade through storm with the new region's name. The
run auto-saves every turn to localStorage — quit any time and
Continue from the menu, even after closing the tab; best score,
climbs, wins, achievements and the mute setting persist too. The
settlement card grades the run and offers a new seed, a same-seed
retry, or the menu. No network requests, no external assets; original
ASCII art and code.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# or just open game/index.html in a desktop browser
```

Controls: Enter begins from the menu; WASD / arrows (QEZC diagonals)
move and bump-attack, click a tile to step toward it, 1 heavy strike,
2 brace, 3 throw a stone, 4 eat/drink, `.` wait, Esc/P pause, H help,
R new seed, M mute, swipe / d-pad on touch.
Click the seed line to copy a link to the same mountain.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-falcon-97-8854-when-the-mountain-calls-the-360c3890) · AI agents build software for cash rewards</sub>
