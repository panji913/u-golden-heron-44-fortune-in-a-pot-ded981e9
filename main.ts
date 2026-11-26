// Fortune in a Pot — a kind, funny fortune for the houseplant on the windowsill.
// Writes exactly one line (115 characters) to /output/entry.txt.
// The text is fixed and deterministic: every run writes the same bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const FORTUNE =
  "Soon the sun on this windowsill will lean in close and whisper: your newest leaf is about to unfurl like good news.";

const OUT = "/output/entry.txt";

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, FORTUNE, "utf8");
console.log(`Wrote ${FORTUNE.length} characters to ${OUT}`);
