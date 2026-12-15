import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sorry — I joined the 9 AM call in my dream, where it went great, and woke up at 9:04.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
