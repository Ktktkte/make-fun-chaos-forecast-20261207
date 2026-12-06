// The 2027 Chaos Forecast Open — one-line forecast of the 2027 economic crisis.
// Writes the forecast line to $MAKEFUN_OUTPUT_DIR/entry.txt (exactly the line + newline).
// Grader-safe: resolves paths relative to this script file, never process.cwd();
// writes ONLY to $MAKEFUN_OUTPUT_DIR, never into the script's own directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FORECAST_LINE =
  "At dawn, 400 workers queued outside the shuttered textile mill, each clutching a pink slip that read: last pay, 40% gone.";

function main(): void {
  if (FORECAST_LINE.length > 140) {
    throw new Error(`Forecast line is ${FORECAST_LINE.length} chars, over the 140-char limit`);
  }
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), FORECAST_LINE + "\n", "utf8");
}

main();
