import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// A one-line roast of a Wi-Fi connection that only fails on calls.
const entryParts = [
  "My Wi-Fi has full bars everywhere except on a call, ",
  "when 'can you see my screen?' turns five bars into a memorial.",
];
const entry = entryParts.join("");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryFile, entry, "utf8");
