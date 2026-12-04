const salesLine: string = "Ventriloquists: our karaoke machine, $60 — finally, a duet partner who never moves his lips either.";
const fs = await import("node:fs"); const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; fs.mkdirSync(outDir, { recursive: true }); fs.writeFileSync(`${outDir}/entry.txt`, salesLine, "utf8");
