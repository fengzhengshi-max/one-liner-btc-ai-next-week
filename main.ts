// One Line on Next Week: Bitcoin and AI Agents — make.fun entry.
//
// The program writes a single-sentence prediction for what Bitcoin and AI
// agents do next week to /output/entry.txt. The prediction is a fixed
// string: the same input always produces the same file, so the two grading
// runs are byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "Next week Bitcoin claws back to $55K as AI agents buy the dip their own panic caused, then the first agent-run hedge fund blows up on 100x leverage and blames its training data.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, PREDICTION, "utf8");

console.log(`Wrote ${PREDICTION.length} characters to ${outPath}:`);
console.log(PREDICTION);
