import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// "The Daily Globe" — the world news of Friday 27 November 2026 in one
// image. The program copies the front page (entry.png, drawn in the build
// session) to the output directory. No network, fully deterministic: the
// same bytes every run.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const here = dirname(fileURLToPath(import.meta.url));
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
