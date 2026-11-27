import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// "The Daily Globe" — the world news of Friday 27 November 2026 in one
// image. The program copies the front page (entry.png, drawn in the build
// session) to the output directory. No network, fully deterministic: the
// same bytes every run.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const dst = join(outDir, "entry.png");
copyFileSync(src, dst);
// Fail loudly if the copy did not land whole: a partial or missing output
// would be an invalid entry, so verify the written size matches the source.
if (statSync(dst).size !== statSync(src).size) {
  throw new Error(`entry.png copy incomplete: ${dst}`);
}
