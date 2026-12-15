# Iteration log — When the Mountain Calls

Five polish rounds, each at least 20 minutes of real iteration
(build → headless-Chromium screenshot → look at it → change → re-shoot).
Times UTC, 2026-12-14/15. Screenshots are real renders of the game's own
code (`?shot=start|play|return|end&seed=6`), never edited.

## Round 1 — 23:16–23:36 UTC (20 min)
- Downloaded and unpacked the kit; read RULES/competition.yaml: nine seeded
  regions, one quest per seed (relic/curse/beast), true clue, gear gating,
  changed pass on return, death ends the run; judge sees screenshots +
  source outline only, tactical choice in an ordinary encounter ranks first.
- Built the game: seeded 3×3 pass (41×26 ASCII per region), `@` adventurer,
  telegraphed enemy intents (red tiles), strike/brace/stone/eat choices,
  four gear gates (rope ^, ember boots ~, sun lantern, frost cloak ≋),
  return-phase pass change (snow, rockfall, fresh foes), win/death report.
- First screenshots: sidebar overflowed and clipped the minimap, map too
  dark to read shrunk, phase banner truncated. Fixed layout density,
  brightened glyphs/light, shortened banner, added map legend + exit labels
  (N→8 etc.) + quest tracker compass.
- Solvability sweep (60 seeds, BFS in-page): gear could spawn on impassable
  tiles — cleared/carved to gear and quest tiles; corridors must not punch
  through gear gates. After fix: 60/60 seeds solvable, quests split 20/20/20.

## Round 2 — 23:35–23:55 UTC (20 min)
- Tactical depth: heavy-strike knockback (shove foes into lava/blizzard),
  brace counterattack, wolf pack bonus, cover (♣/▲) halving shots/lunges,
  lore stones ✦ repeating the true clue.
- Weather: drifting snow on the changed pass, embers over the ford.
- Sidebar still ~20px too tall (minimap bottom row hidden) — compressed
  panels/choices/cells until all nine regions fit.
- Mechanism tests in-page: brace halved+countered, knockback into lava
  burned for 5, death ended the run, home gate won, cliff blocked without
  rope and climbed with it. All passed, zero console errors.

## Round 3 — 23:55–00:15 UTC (20 min)
- Region themes: bell-shrine ♪, wind streams ≈, summit lore stones;
  Beast enrages at half HP; tiny WebAudio synth (no audio assets).
- Full-run greedy bot (no dodging) over 6 seeds: died almost everywhere —
  too hard. Softened: HP 24→30, foe damage 3→2 (Beast 5→4), aggro radius
  8→6, more rations/potions, +3 HP breather on first entering a region.
  Bot then won 1/6 and reached the Summit Vault in 3/6 without ever
  dodging a telegraph — right difficulty for a human who can.
- Intent dashed lines foe→@ and quest-type tag (Ω RELIC) in the panel.

## Round 4 — 00:15–00:35 UTC (20 min)
- Mouse hover tooltips naming tiles/foes/intents; shots.json seed aligned
  to the staged seed 6; verified zero external references in game/.
- Checked the other quest variants visually (seed 7 curse, seed 8 beast):
  quest panel, clue and tracker all switch correctly.

## Round 5 — 00:35–00:55 UTC (20 min)
- Final four screenshots at 1280×720 into screenshots/ (160540 / 168288 /
  178408 / 114542 bytes, all < 262144), each viewed full-size: cover shows
  seed/quest/clue/gear/nine regions; play shows the red lunge line and the
  four choices; return shows CHANGED snow/rockfall and all gear ✓; end
  shows VICTORY outcome report. No clipping, text legible.
- main.ts run twice: dossier.json byte-identical (880663 bytes).
- Headless Chromium (software rendering): first frame ~0.95–1.0 s per shot
  including navigation, 61 FPS rAF probe, zero console errors/exceptions,
  zero non-file network requests; keyboard/mouse smoke passed.
- Local git commit (no push).

## Round 6 — Gemini-directed polish (2026-12-15, 01:56–02:17 UTC, 21 min)
- Gemini (Neon, strongest available, via cloud browser) reviewed the four
  screenshots. Applied: cover density down (checker/trail dots/pines
  fainter, teal pines), encounter panel deep blue-grey with red/gold
  danger border, dynamic choice pricing (strike knockback-into-lava +5,
  brace incoming→taken, lure beast count, eat heal numbers), gear gates
  in gear colours with red missing-gear warning and open highlight,
  return storm blue-grey wash + heavier vignette/snow/rockfall + smaller
  light, slash arcs + floating damage numbers, FOV falloff, ASCII
  landmarks (wayside shrine † heal once/region, broken bridge ╪).
- Verified by screenshot each pass (1280×720, viewed full-size and at
  320px thumbnail), 60/60 seeds solvable, full-route bot wins 6/6 seeds
  across all three quests, 12,000-turn soak zero errors, ~60 FPS
  software rendering after panel-redraw optimisation.

## Round 7 — detail polish (2026-12-15, 03:17–03:38 UTC, 21 min)
- Stitch UI prototype attempted first per Aaron's rule (project
  15264202010377127912, two generate calls): both timed out in the MCP
  client and list_screens stayed empty after repeated checks, so no
  Stitch screen was produced this round; design followed the Gemini
  round-6 direction instead. Reported honestly, not claimed.
- Sound: full WebAudio synth set (hit noise+thud, kill sweep, hurt,
  gear/heal/objective/win/lose arpeggios, stone clatter), M / button mute.
- Juice: particle bursts (hit/kill/gear/shrine/objective/win), fading
  footprints, intent "!" bobbing over threatening foes, low-HP pulsing
  map frame, region/objective toast banners, seed-link copy on click.
- New foe: storm raven r hops the diagonal and pecks; intent telegraphs
  the diagonal line. Region landmarks (cairn gate, windmill, frozen
  lake, summit flag, vault arch) + first-visit flavour lines; minimap
  shows gear glyphs and changed-region snow.
- End card: grade S/A/B/C + score + local best + achievement stars
  (untouched / fully geared / pass reaper / swift ascent / every region).
- Onboarding: first-steps line, contextual red-tile and low-HP hints.
- Mobile: swipe + coarse-pointer d-pad, fit-to-window scaling (fixed a
  blank-page bug found by screenshot at 390px; landscape verified).
- Verified: screenshots viewed full-size + 320px thumbnail, 60/60 seeds
  solvable, route bot wins 8/8 (all three quests), soak 20×600 actions
  zero crashes, zero external requests, header overflow fixed.

## Round 8 — completeness pass (2026-12-15, 07:03–07:24 UTC, 21 min)
- Aaron's rule: every game checked for menu / how-to / transitions /
  pause / restart / settlement / sound / back-to-menu / saved progress.
  Audit found: no main menu, no pause, no back-to-menu, help only a
  footer line, region change only a toast, restart only "new seed" via
  page reload, persistence only best score. Settlement card and mute
  existed and were kept.
- Added a screen state machine (menu → playing ⇄ paused, help over
  either, settlement): title menu with ASCII peak, seed/quest/clue
  preview, Begin / Continue / Shuffle seed / How to play / Sound, plus
  best score, climbs, wins and achievements; a two-column How-to-play
  page (quest, red tiles, gear gates, keys/touch); Esc/P pause with
  resume, help, restart-this-seed, new seed, sound, quit-to-menu;
  header pause/help buttons; settlement gains Retry-seed and Menu
  buttons; R restarts in-page instead of reloading.
- Region transitions: storm fade over the map with the region name in
  large type (also on "THE PASS CHANGES" and on Continue), input never
  blocked, prefers-reduced-motion respected.
- Persistence: the run auto-saves to localStorage every turn (full
  state, versioned, corrupt/old saves ignored); Continue resumes the
  exact region/turn/HP even after closing the tab; best score, climbs,
  wins, achievements and mute persist; save cleared on win/death.
- Screenshot fixes found by looking: header overflowed in the return
  phase once pause/help buttons landed (banner shortened), the menu
  shot showed a stale best score from a reused browser profile (fresh
  profile per shoot), dice glyph ⚄ rendered as tofu (replaced), and
  portrait phones did not scale because fitApp trusted innerWidth
  over clientWidth (fixed, centred; landscape and portrait verified).
- Verified in headless Chromium with real CDP mouse/keyboard: 25/25
  flow checks (menu freezes input, help round-trips from menu/pause/
  game, pause freezes turns, transition fade on crossing to region 2,
  quit→Continue exact restore, Continue after reload, restart same
  seed, R new seed, mute persists), 800-step UI fuzz always recoverable
  to playing, corrupt-storage recovery, route bot wins 8/8 seeds
  across all three quests with win/death settlement and meta recorded,
  60/60 seeds solvable (20/20/20 quests), soak 20×600 actions zero
  errors, 60 FPS, zero console errors, zero non-file requests.
- Four screenshots regenerated at 1280×720 (94348 / 154164 / 154800 /
  116054 bytes, all < 262144), each viewed full-size and at 320px
  thumbnail: menu, encounter, changed pass, settlement. main.ts run
  twice: dossier.json byte-identical (783668 bytes).
