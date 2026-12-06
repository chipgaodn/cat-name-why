// Your Cat's Name — and Why It's Called That
// Writes a single line of plain text to /output/entry.txt:
// the cat's name and the real reason behind it.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Miso — the day we brought her home, she climbed into the soup pot on the stove and fell asleep in it.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Revision: enforce the gate ourselves before writing — the sealed scorer
// requires UTF-8 text of 1 to 280 characters, not only whitespace, one line.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 280) {
  throw new Error(`entry is ${chars.length} characters, must be 1-280`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${chars.length} chars to ${outPath}`);
