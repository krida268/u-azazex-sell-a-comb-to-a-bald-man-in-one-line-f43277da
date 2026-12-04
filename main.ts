import { mkdirSync as mkOut, writeFileSync as putText } from "node:fs";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const salesLine = "$4 comb: scalp massage, beard tidy, bottle opener—three jobs, zero hair required.";
mkOut(targetDir, { recursive: true });
putText(`${targetDir}/entry.txt`, salesLine + "\n", "utf8");
