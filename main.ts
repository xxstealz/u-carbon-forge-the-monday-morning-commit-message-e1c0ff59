// Cached Error, Monday Traffic — u-carbon-forge-the-monday-morning-commit-message-e1c0ff59
// Writes one single-sentence git commit message to /output/entry.txt.
// Node 22, stdlib only. No network, no file reads, deterministic:
// the same constant is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "Friday's deploy only worked because nobody used it all weekend, and the CDN cached the 500 page for Monday's first real users.";

// Gate: UTF-8 text, 1-200 characters, not only whitespace, exactly one sentence.
// Kept as its own function so main() stays a plain write and the gate
// can be reasoned about (and tested) on its own.
function assertEntryGate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} is outside 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1) {
    throw new Error(
      `entry has ${terminators.length} sentence terminators, expected exactly 1`,
    );
  }
}

function main(): void {
  assertEntryGate(ENTRY_TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
}

main();
