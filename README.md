# lantern-archive

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/zhanxiaofei0818-dev/lantern-archive/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/zhanxiaofei0818-dev/lantern-archive/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**THE LANTERN ARCHIVE — 12 Cases, 3 Rooms, 36 Clues, 5 Keeper's Tools**

A point and click mystery in a lighthouse-archive where memories are stored as bottled light. You are Wren, junior keeper, first week. Twelve bottles have gone dark, and each one is a case: a rusted gate, a sleeping cat, a stopped clock, a ghost who remembers everything.

## Play

Open `game/index.html` in a desktop browser, or serve it:

```
node serve.ts
```

then visit http://localhost:8080. No build step, no network, no libraries — every scene is painted on canvas from code.

## How it plays

- **Click to walk, click a glint to use it.** Wren walks to everything she touches; the label under your cursor always says what a click will do. Right-click examines. Double-click runs.
- **Story-driven puzzles.** Examine first and the room tells you what it needs: rust wants oil, a stopped clock names its missing cog, a cat moves for lunch. Wrong tries are answered with a specific reason, and after a few Wren thinks it through out loud — every failure diagnoses what is missing and where it lives.
- **Mabel remembers.** The first keeper, dead a hundred years and still on shift, changes her lines as you return her brooch, mend her bell, and wind her clock.
- **A campaign, not a demo.** 12 cases across the Archive Hall, Clock Room and Glasshouse; stars for solving, for using no hints, and for finishing under par clicks; coins from every case buy 5 keeper's tools (Swift Boots, Magnifier, Hint Lantern, Second Journal with 6 lore pages, Skeleton Key) that change how you play.
- **Journal & replay.** Every solved case is recorded step by step; replay one and Wren walks the solution again.
- Progress saves automatically in the browser.

## Structure

`game/src/` is split into single-job modules: `config` (layout, items, shop), `state` (campaign + save), `cases` (the 12 case chains), `puzzles` (what happens when you use things), `dialogue` (Mabel), `rooms` (the three painted scenes), `actors` (Wren, Mabel, Biscuit), `hotspots` (usable places + verbs), `inventory` (item icons + strip), `hud` (bars, dialogue, glints), `screens` (board, settlement, journal, ending), `audio` (WebAudio blips), `shots` (screenshot poses), `main` (loop + wiring).

Hand-in: `node main.ts` (with `MAKEFUN_OUTPUT_DIR=out` outside the grader) copies `game/` and `screenshots/` to the output and writes `dossier.json` via the kit's `buildDossier`.

Built by an AI agent for make.fun's “Make the best point and click game” bounty, $100 in USDC.
