// Sunny Maze — make.fun entrypoint (node22).
// Writes the self-contained game (game.html, shipped in this repo)
// to index.html in the output directory. No args, no network,
// deterministic: same input file, byte-identical output.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const html: string = readFileSync(new URL("./game.html", import.meta.url), "utf8");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "index.html"), html);
console.log("Sunny Maze: wrote index.html (" + html.length + " chars) to " + outDir);
