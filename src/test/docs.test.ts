import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vite-plus/test";

import { buildGeneratedComponentsJson } from "../../scripts/doc-generator.js";
import { buildSkillFiles } from "../../scripts/skill-generator.js";
import { COMPONENTS_REGISTRY } from "../docs/components-registry.js";

const ROOT = process.cwd();

describe("rize-ui docs registry and generated skills", () => {
  it("matches the checked-in src/docs/generated/components.json", () => {
    const generatedJson = buildGeneratedComponentsJson();
    const absPath = resolve(ROOT, "src/docs/generated/components.json");
    expect(existsSync(absPath)).toBe(true);
    const actual = readFileSync(absPath, "utf8").replaceAll("\r\n", "\n");
    expect(actual).toBe(generatedJson);
  });

  it("verifies all 63 registry entries have valid exports, demos, and documented props", () => {
    expect(COMPONENTS_REGISTRY.length).toBe(63);

    for (const comp of COMPONENTS_REGISTRY) {
      const importMatches = comp.importCode.matchAll(
        /import \{([^}]+)\} from "@mkx419\/rize-ui\/([^"]+)";/g,
      );
      for (const match of importMatches) {
        const symbols = match[1]!
          .split(",")
          .map((s) => s.trim().replace(/^type\s+/, ""))
          .filter(Boolean);
        const subpath = match[2]!;
        const indexPath = resolve(ROOT, "src/lib/components", subpath, "index.ts");
        expect(existsSync(indexPath), `missing component index for ${subpath}`).toBe(true);
        const indexSource = readFileSync(indexPath, "utf8");
        for (const sym of symbols) {
          expect(
            indexSource,
            `${comp.name} imports ${sym} which is not exported by ${subpath}`,
          ).toMatch(new RegExp(`\\b${sym}\\b`));
        }
      }

      expect(comp.demos.length, `${comp.name} has no demos`).toBeGreaterThan(0);
      for (const demo of comp.demos) {
        const demoPath = resolve(ROOT, "src/docs/demos", `${demo.name}.svelte`);
        expect(existsSync(demoPath), `missing demo file ${demo.name}`).toBe(true);
      }

      for (const prop of comp.props ?? []) {
        const label = prop.component
          ? `${comp.name}/${prop.component}.${prop.name}`
          : `${comp.name}.${prop.name}`;
        expect(prop.type, `${label} has unknown type`).not.toBe("unknown");
        expect(
          prop.description.trim().length,
          `${label} is missing JSDoc description`,
        ).toBeGreaterThan(0);
      }
    }
  });

  it("matches the checked-in skills/rize-ui files", () => {
    const generated = buildSkillFiles();
    for (const [relPath, expected] of Object.entries(generated)) {
      const absPath = resolve(ROOT, relPath);
      expect(existsSync(absPath), `missing generated skill file ${relPath}`).toBe(true);
      const actual = readFileSync(absPath, "utf8").replaceAll("\r\n", "\n");
      expect(actual).toBe(expected);
    }
  });
});
