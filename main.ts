import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Internet in One Word: "Procrastination"
// One word, written to /output/entry.txt as the gate requires.
const word = "Procrastination";
const outDir = "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, word + "\n", "utf8");
console.log(`Wrote "${word}" to ${outFile}`);
