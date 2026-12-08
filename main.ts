import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You have arrived. Your destination is this wheat field. It has always been this wheat field.";

// GPS voice: calm, certain, and completely unbothered that you are lost.
// Keep the entry exactly one line: collapse any stray whitespace.
const singleLine = line.replace(/\s+/g, " ").trim();
if (singleLine.length < 1 || singleLine.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${singleLine.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), singleLine + "\n", "utf8");
