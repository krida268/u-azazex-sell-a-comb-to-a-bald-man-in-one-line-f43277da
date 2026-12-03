import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Tightrope walkers: our roller skates, $55, free returns — the wire was getting predictable.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
