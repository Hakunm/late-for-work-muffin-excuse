import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Sorry I'm late, I saw you at the coffee shop and bought a muffin I didn't want just to avoid walking in together.";

const trimmed = ENTRY_LINE.trim();
if (trimmed.length < 1 || trimmed.length > 120 || trimmed.includes("\n")) {
  throw new Error(`Invalid entry length or format: ${trimmed.length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), trimmed, "utf8");
