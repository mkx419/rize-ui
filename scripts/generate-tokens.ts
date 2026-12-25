import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

import { buildTokenArtifacts } from "./token-generator.js";

const ROOT = process.cwd();
const CSS_OUT = resolve(ROOT, "src/lib/tokens.generated.css");
const JSON_OUT = resolve(ROOT, "src/docs/generated/tokens.json");

const { css, json } = buildTokenArtifacts();

mkdirSync(dirname(CSS_OUT), { recursive: true });
mkdirSync(dirname(JSON_OUT), { recursive: true });

writeFileSync(CSS_OUT, css, "utf8");
writeFileSync(JSON_OUT, `${JSON.stringify(json, null, 2)}\n`, "utf8");

console.log(`Generated ${CSS_OUT}`);
console.log(`Generated ${JSON_OUT}`);
