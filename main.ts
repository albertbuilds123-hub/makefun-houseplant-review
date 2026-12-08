import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The houseplant's one-line review of its caretaker, in the plant's own
// voice: two stars, honest about the watering, the light and the neglect.
const ENTRY =
  "Two stars. I asked for weekly water and one window. " +
  "I got a drought, a dark corner, and a speech about resilience. " +
  "My leaves are drafting a formal complaint.";

const MAX_CHARS = 199;

// The review must stay one line and carry its rating: a plant that
// cannot count its own stars has no business judging its human.
const REQUIRED = ["Two stars"];

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) {
    throw new Error("read-back mismatch: output differs from entry text");
  }
  if (back.length < 1 || back.length > MAX_CHARS) {
    throw new Error(`entry length ${back.length} outside 1-${MAX_CHARS}`);
  }
  if (back.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  for (const fragment of REQUIRED) {
    if (!back.includes(fragment)) {
      throw new Error(`entry is missing required fragment ${fragment}`);
    }
  }
  console.log(`wrote ${outPath} (${back.length} chars)`);
}

main();
