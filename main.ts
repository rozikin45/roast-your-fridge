// One Line, One Laugh: Roast Your Fridge
// Writes a single original fridge roast (one line, <= 200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const LINE =
  "My fridge has a 'quick chill' button that does absolutely nothing, just like the motivational quotes stuck to its door.";

// The gate requires 1-200 non-whitespace characters, one line.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`Entry line invalid: ${LINE.length} chars`);
}

const outDir = "/output";
const outFile = resolve(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${outFile}`);
