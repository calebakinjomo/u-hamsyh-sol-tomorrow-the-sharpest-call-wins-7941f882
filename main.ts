// SOL Tomorrow: The Sharpest Call Wins — make.fun entry (program/v1, Node 22).
// Writes the one price call for tomorrow (Sat Dec 5) to /output/entry.txt.
//
// The call: SOL closes tomorrow at $69.40 — the 61.8% retracement of the
// $73.75–$62.35 quantum-scare flush. The NSA clarified there is no immediate
// threat, the liquidation flush is done, and SOL already reclaimed $67.
// Invalidation: a close below $64.50 (the 7-day low) proves the call wrong.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "SOL closes tomorrow at $69.40, the 61.8% retracement of the $73.75–$62.35 quantum-scare flush: the NSA clarified there is no immediate threat, the liquidation flush is done, and SOL already reclaimed $67. Wrong if SOL closes below $64.50.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Guard: the call must be a real 1–300-char entry, not blank or over-long.
if (ENTRY.length < 1 || ENTRY.length > 300 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-300 non-blank chars, got ${ENTRY.length}`);
}
writeFileSync(outPath, ENTRY, "utf8");

// Read-back verification: the written file must match ENTRY byte for byte.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: entry.txt does not match ENTRY");
}
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
