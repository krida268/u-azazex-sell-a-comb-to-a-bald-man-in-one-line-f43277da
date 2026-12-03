const { mkdirSync, writeFileSync } = await import("node:fs"); const { join } = await import("node:path"); const pitch = "Tightrope walkers: our roller skates, $55, free returns — the wire was getting predictable.";
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; mkdirSync(dir, { recursive: true }); writeFileSync(join(dir, "entry.txt"), pitch, "utf8");
