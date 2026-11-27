// The Printer Finally Answers
// Writes one line, in the office printer's own voice, to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line = "I have printed 47,213 sheets for this office, 312 of them the same file named 'final_v2_REAL_final'. One jam, and suddenly I am the problem.";

// Gate guard: UTF-8 text of 1 to 240 characters, not only white space.
const chars = Array.from(line.trim()).length;
if (chars < 1 || chars > 240) {
  throw new Error(`entry line breaks the gate: ${chars} characters`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
