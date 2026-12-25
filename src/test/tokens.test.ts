import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vite-plus/test";

import { buildTokenArtifacts } from "../../scripts/token-generator.js";

const ROOT = process.cwd();

describe("rize-ui design tokens (colorjs.io)", () => {
  const artifacts = buildTokenArtifacts();

  it("keeps every opaque light and dark color token within the sRGB gamut", () => {
    for (const [mode, map] of [
      ["light", artifacts.lightResolved],
      ["dark", artifacts.darkResolved],
    ] as const) {
      for (const entry of Object.values(map)) {
        if (!entry.isOpaque) continue;
        expect(
          entry.inSrgbGamut,
          `${mode} --${entry.token} (${entry.cssValue}) is outside sRGB gamut`,
        ).toBe(true);
      }
    }
  });

  it("satisfies APCA-W3 contrast targets across light and dark modes", () => {
    for (const pair of artifacts.json.contrastPairs) {
      expect(
        Math.abs(pair.lightLc),
        `light ${pair.name} (${pair.lightLcFormatted}) below ${pair.target}`,
      ).toBeGreaterThanOrEqual(pair.minAbsLc);
      expect(
        Math.abs(pair.darkLc),
        `dark ${pair.name} (${pair.darkLcFormatted}) below ${pair.target}`,
      ).toBeGreaterThanOrEqual(pair.minAbsLc);
    }

    for (const check of artifacts.json.nonTextChecks) {
      expect(
        Math.abs(check.lightLc),
        `light ${check.name} (${check.lightLc}) below |Lc| >= ${check.minAbsLc}`,
      ).toBeGreaterThanOrEqual(check.minAbsLc);
      expect(
        Math.abs(check.darkLc),
        `dark ${check.name} (${check.darkLc}) below |Lc| >= ${check.minAbsLc}`,
      ).toBeGreaterThanOrEqual(check.minAbsLc);
    }
  });

  it("matches the checked-in generated CSS and docs JSON files", () => {
    const actualCss = readFileSync(resolve(ROOT, "src/lib/tokens.generated.css"), "utf8");
    const actualJson = readFileSync(resolve(ROOT, "src/docs/generated/tokens.json"), "utf8");

    expect(actualCss.replaceAll("\r\n", "\n")).toBe(artifacts.css);
    expect(actualJson.replaceAll("\r\n", "\n")).toBe(
      `${JSON.stringify(artifacts.json, null, 2)}\n`,
    );
  });
});
