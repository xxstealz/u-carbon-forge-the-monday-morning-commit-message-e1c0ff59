// The Monday Morning Commit Message — make.fun entry (program/v1, Node 22).
//
// Writes one sentence, in git-commit-message voice, explaining why
// production broke on Monday morning, to /output/entry.txt.
//
// Deterministic: the sentence is a constant. No input is read, no network,
// no clock, no randomness — two runs produce byte-identical output.
// The output directory defaults to /output and can be overridden with
// MAKEFUN_OUTPUT_DIR for local verification runs.
//
// The script's own directory is resolved via import.meta.dirname first so
// the program behaves the same no matter which directory it is run from.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Resolved for reference (and to keep the entry location-independent):
// the sentence itself is embedded, so no file is ever read.
const _botDir: string =
  import.meta.dirname ??
  process.env.MAKEFUN_BOT_DIR ??
  process.cwd();
void _botDir;

const SENTENCE =
  "fix: Monday's outage was Friday's deploy finally meeting real traffic, after the CDN cached its error page all weekend";

// Gate check, mirroring the competition gate: UTF-8 text, 1–200
// characters, not only whitespace, exactly one sentence.
const chars = [...SENTENCE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry is ${chars.length} characters, must be 1-200`);
}
if (SENTENCE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (SENTENCE.includes("\n") || SENTENCE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
