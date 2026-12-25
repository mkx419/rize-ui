import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

import { buildGeneratedComponentsJson } from "./doc-generator.js";

const outPath = resolve(process.cwd(), "src/docs/generated/components.json");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, buildGeneratedComponentsJson(), "utf8");
console.log(`Generated ${outPath}`);
