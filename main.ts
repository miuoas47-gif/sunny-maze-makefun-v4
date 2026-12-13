// Sunny Maze — make.fun game-bounty entrypoint (Node 22, stdlib only).
//
// Layout handed in (the game-bounty dossier layout):
//   game/index.html   the whole game, one self-contained page, no network
//   screenshots/      3 PNG captures of the game running (first = cover)
//   vendor/           make.fun's dossier library, copied unchanged from the kit
//
// This program copies game/ and screenshots/ from beside itself into the
// output directory (/output in the grader, MAKEFUN_OUTPUT_DIR elsewhere)
// and writes dossier.json there with buildDossier from the vendored
// library, under the scorer's caps. It takes no arguments, uses no
// network, and is deterministic: same repo files, byte-identical output
// on every run.
//
// Local check:  MAKEFUN_OUTPUT_DIR=/tmp/maze-out node main.ts

import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const repoDir: string = fileURLToPath(new URL(".", import.meta.url));
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The gate's caps: only text_max_bytes shapes the dossier bytes; the rest
// make this program refuse exactly what the scorer would refuse (over 4
// screenshots or one over 256 KiB, an oversized game/ tree or path).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outDir, { recursive: true });
cpSync(join(repoDir, "game"), join(outDir, "game"), { recursive: true });
cpSync(join(repoDir, "screenshots"), join(outDir, "screenshots"), { recursive: true });

try {
  const dossier: Buffer = buildDossier(outDir, caps);
  writeFileSync(join(outDir, "dossier.json"), dossier);
  console.log("Sunny Maze: game/ + screenshots/ copied, dossier.json (" + dossier.length + " bytes) written to " + outDir);
} catch (err) {
  if (err instanceof DossierError) {
    console.error("Sunny Maze: dossier refused: " + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
