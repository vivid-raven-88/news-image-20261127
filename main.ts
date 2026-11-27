// news-image-20261127 — "The World in One Day": one image summing up the
// world news of Friday 27 November 2026.
//
// The entry is a single committed PNG (entry.png), drawn from scratch with
// PIL as a newspaper front page: a navy masthead naming the day, then six
// stories in a 2x3 grid, each with a flat pictogram, a bold headline and a
// short factual subline — the EU summit ending with no budget or Ukraine
// loan deal; Russia's 155-drone night over Ukraine; Trump telling Putin to
// pull back; the UN warning of 16 hunger hotspots; China stocks surging;
// and the Karachi building collapse. Every story was checked against news
// reports dated 27 November 2026 before it was drawn.
//
// This program only copies that image to the output directory; it draws
// nothing and needs no network. The output directory comes from
// MAKEFUN_OUTPUT_DIR (the grader sets it to /output) and defaults to
// /output. Only the directory's contents are cleared — the directory
// itself is never removed, because the grader may have mounted it.
import { copyFileSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
copyFileSync(join(repoDir, "entry.png"), join(outDir, "entry.png"));
