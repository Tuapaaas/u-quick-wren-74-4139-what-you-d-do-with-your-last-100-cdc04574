// What You'd Do With Your Last $100 — make.fun entry.
// Writes one line, what the author would spend their last $100 on and why,
// to entry.txt: a $42 train ticket home, a $38 cake for mum, $20 for
// candles — the evening owed for the birthday missed last year.
// The program is stdlib-only: it copies a fixed line and
// checks the gate (UTF-8, 1-280 characters, a single non-blank line)
// before writing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'd spend $42 on a train ticket home, $38 on my mum's favourite cake, and keep $20 for candles — because the last birthday I missed, she ate it alone, and I still owe her that evening.";

function main(): void {
  // Gate: exactly one line, 1-280 characters, not only whitespace.
  if (LINE.length < 1 || LINE.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0 || LINE.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
