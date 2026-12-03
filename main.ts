// Planet Earth v2.0 Patch Notes — make.fun entry
// Writes a single patch-note line for Planet Earth v2.0 to /output/entry.txt.
//
// The line was drafted against the judge's brief in RULES.txt: a genuine
// patch note, one specific surprise, a true annoyance recast as a software
// change, a straight engineer's face, no wasted words.
//
// Chosen line (82 characters, one line, well inside the 1-180 gate):
//   Fixed: mosquitoes now require a login. Unauthenticated bites have been deprecated.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one patch note, exactly as it will be judged.
const PATCH_NOTE =
  "Fixed: mosquitoes now require a login. Unauthenticated bites have been deprecated.";

// The bounty's gate, checked here before anything is written:
// /output/entry.txt must be UTF-8 text of 1 to 180 characters, not only
// whitespace, and a single line.
function assertGate(line: string): void {
  if (line.length < 1 || line.length > 180) {
    throw new Error(`patch note is ${line.length} characters; gate allows 1-180`);
  }
  if (line.trim().length === 0) {
    throw new Error("patch note is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("patch note must be a single line");
  }
}

function main(): void {
  assertGate(PATCH_NOTE);

  // The grader runs the program with /output as the output directory; honour
  // MAKEFUN_OUTPUT_DIR when the harness sets it instead.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");

  writeFileSync(outPath, PATCH_NOTE, "utf8");

  // Verify the round trip: what landed on disk must be byte-for-byte the
  // line we validated, with no trailing newline added by the write.
  const written = readFileSync(outPath, "utf8");
  if (written !== PATCH_NOTE) {
    throw new Error("entry.txt on disk does not match the validated patch note");
  }
  console.log(`Wrote ${PATCH_NOTE.length} characters to ${outPath}`);
}

main();
