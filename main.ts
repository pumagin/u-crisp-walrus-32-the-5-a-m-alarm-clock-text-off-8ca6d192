import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "It's 5 a.m. — I already bragged to the toaster you're a morning person, so don't embarrass me in front of the appliances.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`chars=${line.length}`);
