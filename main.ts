// Full bars, no shame: the betrayal is timed to the start of every call.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const roastParts = [
  "My Wi-Fi has full bars and no shame: perfect all day, ",
  "then the second a call starts it vanishes and leaves me nodding at my own frozen face.",
];

const roastDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(roastDir, { recursive: true });
writeFileSync(join(roastDir, "entry.txt"), roastParts.join(""));
