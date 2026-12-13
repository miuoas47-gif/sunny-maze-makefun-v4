# sunny-maze-makefun-v4

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/miuoas47-gif/sunny-maze-makefun-v4/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/miuoas47-gif/sunny-maze-makefun-v4/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

**☀ Sunny Maze ⚑** — a bright, instantly readable maze game. Guide the big
orange hero through thick navy walls on a sunny chequered floor: grab the
cyan 💎 gems (+50 each), dodge the purple blobs (they chase you — three
lives!), and reach the green ⚑ flag. Every level is a bigger seeded maze
with more gems and blobs, a timer bonus, a breadcrumb trail, and a 💡 hint
button that flashes the route to the flag for −20 points.

## Play

Open `game/index.html` in any browser — it is one self-contained file with
zero external references. Move with **arrow keys / WASD**, the on-screen
arrow pad, or **swipe** on the maze. `R` returns to the start. Optional
URL params pick a starting point: `?level=3&seed=42&hint=1`.

## Run it (make.fun entrypoint)

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`main.ts` (Node 22+, no dependencies, no arguments) copies `game/` and
`screenshots/` into `MAKEFUN_OUTPUT_DIR` (default `/output`) and writes
`dossier.json` there via `buildDossier` from `vendor/makefun-game.ts`
(the make.fun kit library, unchanged), deterministically and
byte-identically on every run. `screenshots/` holds three PNG captures of
the game running; the first by name is the cover.

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-maze-game-20261212-1200) for "Make the best maze game". MIT licensed.</sub>
