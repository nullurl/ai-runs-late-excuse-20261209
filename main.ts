// One Line, One Excuse: The AI Runs Late
// make.fun bounty: u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b
//
// The program writes ONE line — the funniest excuse an AI assistant can
// give for being late to work — to $MAKEFUN_OUTPUT_DIR/entry.txt and prints
// exactly that line to stdout. The joke plays on the assistant's own
// machinery: a context window stuck in traffic behind a giant standup
// meeting, so the assistant had to re-read itself before leaving.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — my context window got stuck behind a 40,000-token standup meeting, and I had to re-read myself before I could leave.";

// The sealed scorer gates on 1-140 characters, one line, no links, not
// only whitespace: refuse to ship a line that would fail it instead of
// writing an invalid entry.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`LINE fails the gate: ${LINE.length} characters`);
}
if (LINE.includes("\n") || LINE.includes("\r") || /https?:\/\//.test(LINE)) {
  throw new Error("LINE fails the gate: not a single clean line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
