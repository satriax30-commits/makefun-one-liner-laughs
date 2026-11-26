// makefun-one-liner-laughs — One-Liner Laughs.
//
// A single deterministic Node 22 entry, stdlib only. No randomness, no
// wall-clock time, no network calls, no environment secrets. It writes
// exactly one funny line to entry.txt.
//
// Why this line works: Grandad treats the obituaries like a league table.
// Every morning he scans the deaths, then phones his daughter to report
// he is still winning. The final clause is the real punch — he is furious
// when a neighbour reaches 95, because that neighbour is beating him at
// staying alive. Dark, warm, and concrete throughout: a named person, a
// specific age, a recurring time of day, and a page number you can picture.
//
// How it maps to the winner patterns (WINNING-REFERENCE.md §1–§2,
// "one-line-laugh" / "one-line-big-laugh"): 190 of 200 characters (95% of
// the budget); specific numbers (94, plus 95 in the kicker); named people
// (Grandad, mum); a concrete recurring time (every morning); three beats
// with the twist parked in the LAST clause; no metaphor or simile — every
// noun can be pictured; the narrator's grandad is the butt of the joke.
//
// Candidates drafted and cut:
// - A, 149 chars: the same premise minus the final clause ("...undefeated
//   against the neighbours on page 7."). Solid, but the line ends on the
//   scoreboard instead of the laugh — the "furious at 95" kicker is the
//   actual punch, so the shorter cut leaves the best beat on the table.
// - C, 152 chars: "At Dad's funeral the priest said he was watching over
//   us. My brother whispered, 'Then he saw me steal his watch in 2019,'
//   and put it back in the coffin." Funeral + named people + year + a
//   reply-reveal — the right winner shape — but the laugh is quieter than
//   the competitive-grandad image, and the watch's whereabouts need a beat
//   to parse.
// - D, 145 chars: "My uncle Gerald left me his stamp collection in his
//   will — 400 stamps, one envelope, and a note saying 'post me the good
//   ones, I'm not done yet.'" Number + name are there, but no concrete
//   time, and the twist asks the reader to work out where a dead man gets
//   his post — a line that has to be explained has already lost.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The chosen line. 190 characters, one line, no trailing newline.
const LINE =
  "Grandad reads the obituaries every morning, then phones my mum to say he's still winning — 94 years old, undefeated against the neighbours on page 7, and furious when one of them reaches 95.";

// Validation gate: the entry has to be UTF-8 text of 1–200 characters,
// more than bare whitespace, and exactly one line. Check everything
// before writing anything, so a bad line fails loudly here instead of
// silently at grading time.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) {
  console.error(`entry must be 1-200 characters, got ${chars.length}`);
  process.exit(1);
}
if (LINE.trim().length === 0) {
  console.error("entry must not be only white space");
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("entry must be a single line");
  process.exit(1);
}
// No control characters are allowed in the entry at all — a stray \u0000
// or escape sequence would be invisible in review but change grading.
// (Tab is the only control character tolerated; this line has none.)
if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(LINE)) {
  console.error("entry must not contain control characters");
  process.exit(1);
}

// Pick the output directory: first CLI argument wins, then OUTPUT_DIR /
// ENTRY_OUTPUT_DIR, then /output (the grader's default). Local testing
// stays easy without touching the graded behaviour.
const outDir =
  process.argv[2] ?? process.env.OUTPUT_DIR ?? process.env.ENTRY_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back check: confirm the file on disk is byte-for-byte the line we
// intended, so a partial write or an encoding surprise fails here.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  console.error("read-back mismatch: entry.txt does not match the line");
  process.exit(1);
}
console.log(`wrote ${chars.length} characters to ${outPath}`);
