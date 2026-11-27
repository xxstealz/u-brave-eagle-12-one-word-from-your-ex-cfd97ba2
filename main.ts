// One Word From Your Ex — writes exactly one word to /output/entry.txt.
//
// The word is the one an ex would use to describe the entrant:
// "Unfinished" — always halfway, always a promise left undone.
// Funny because it lands instantly, and painful because it is true.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Unfinished";

// Gate (competition rules): entry.txt must be UTF-8 text of 1 to 24
// characters, not only white space, and exactly one word.
if (
  WORD.length < 1 ||
  WORD.length > 24 ||
  !WORD.trim() ||
  /\s/.test(WORD)
) {
  throw new Error(`entry word fails the gate: ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
console.log(`wrote ${WORD.length} chars to ${join(outDir, "entry.txt")}`);
