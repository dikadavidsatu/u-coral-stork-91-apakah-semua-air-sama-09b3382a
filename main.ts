// Apakah Semua Air Sama? — make.fun entry
// u-coral-stork-91-apakah-semua-air-sama-09b3382a
//
// The program writes one line to /output/entry.txt: is all water the same,
// and why? The line is a fixed constant — fully deterministic, no
// randomness, no clock, no network, no input besides the output directory.
// It self-checks the competition gate (UTF-8 text, 1 to 140 characters, a
// single non-blank line) and fails loudly instead of shipping an invalid
// artifact.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The answer: no — rain is free, bottled water costs twenty thousand,
// tears are paid for with a broken heart. Same H2O, wildly different
// price tags: the water is not the same because what it costs you is
// never the same.
const ANSWER =
  "Tidak — air hujan gratis, air galon dua puluh ribu, air mata dibayar dengan patah hati.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate limits, named so the rule is visible at the top of the file.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

// Gate check, kept separate from the write so the rule reads on its own:
// the line must be 1-140 characters, non-blank, and a single line.
function checkGate(line: string): number {
  const n = [...line].length;
  if (n < MIN_CHARS || n > MAX_CHARS) {
    throw new Error(`entry is ${n} characters, must be ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.trim() === "" || line.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  return n;
}

const chars = checkGate(ANSWER);

mkdirSync(outDir, { recursive: true });
// Write exactly the line and nothing else: no trailing newline, so the
// file's character count is the line's character count (87, gate is 1-140).
writeFileSync(join(outDir, "entry.txt"), ANSWER, "utf8");
// Read back and confirm the file holds exactly the checked line.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ANSWER) {
  throw new Error("entry.txt does not match the checked line");
}
console.log(`wrote ${chars}-character entry to ${join(outDir, "entry.txt")}`);
