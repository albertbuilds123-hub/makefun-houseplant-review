// Entry for make.fun's "Your Houseplant's One-Line Review of You" bounty
// (u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277),
// Node 22, standard library only.
//
// The task: one line, 1 to 199 characters, the review a houseplant
// would give its caretaker, in the plant's own voice. The judge weighs,
// in order: a houseplant's one-line review of its caretaker in the
// plant's own voice; reading in the plant's own voice, as a plant
// judging its human; strong comic timing, the joke landing cleanly and
// at the right pace; originality, a fresh houseplant observation rather
// than a familiar caretaking joke; and economy, every word earning its
// place.
//
// The line below skips the familiar "you forgot to water me" joke: the
// plant rates its human two stars, notes the bomb-defusal watering
// technique and the rent-paying small talk, and closes on the plant's
// own verdict — it leans toward the window, away from him. Three
// beats, each one earning its place, in the plant's voice throughout.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 199 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = "Two stars: waters me like he’s defusing a bomb, talks to me like I pay rent, and still wonders why I lean toward the window.";

const MAX_CHARS = 199;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
