import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

import { buildSkillFiles } from "./skill-generator.js";

const ROOT = process.cwd();
const files = buildSkillFiles();

for (const [relPath, content] of Object.entries(files)) {
  const absPath = resolve(ROOT, relPath);
  mkdirSync(dirname(absPath), { recursive: true });
  writeFileSync(absPath, content, "utf8");
  console.log(`Generated ${absPath}`);
}
