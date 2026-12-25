import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vite-plus/test";

import { ALL_STORY_DOC_TITLES, getStoryDocMeta } from "../../.storybook/story-meta.js";
import { getStorySource } from "../../.storybook/story-source.js";

const ROOT = process.cwd();

describe("Storybook documentation templates and live sources", () => {
  it("resolves valid subpath exports and live story sources for all 63 components", () => {
    expect(ALL_STORY_DOC_TITLES.length).toBeGreaterThanOrEqual(63);

    for (const title of ALL_STORY_DOC_TITLES) {
      const meta = getStoryDocMeta(title);
      expect(meta, `missing doc meta for ${title}`).toBeTruthy();
      expect(meta!.code).toContain('<script lang="ts">');
      expect(meta!.code).not.toContain('variant="subtle"');
      expect(meta!.code).not.toContain("precision=");
      expect(meta!.code).not.toContain("maxLength=");

      const importMatches = meta!.importPath.matchAll(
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
            `${title} template imports ${sym} which is not exported by ${subpath}`,
          ).toMatch(new RegExp(`\\b${sym}\\b`));
        }
      }

      const liveSource = getStorySource(title);
      expect(liveSource, `missing live story source for ${title}`).toBeTruthy();
      expect(liveSource).not.toContain("#lib/");
    }
  });

  it("syncs minimal templates with story args and variants", () => {
    const ratingHalf = getStoryDocMeta("Forms/Rating", {
      storyName: "HalfSteps",
      args: { size: "lg", step: 0.5, disabled: false },
    });
    expect(ratingHalf?.code).toContain('size="lg"');
    expect(ratingHalf?.code).toContain("step={0.5}");
    expect(ratingHalf?.code).toContain("3.5");

    const iconBtn = getStoryDocMeta("Actions/Button", {
      storyName: "IconButton",
      args: { variant: "secondary", size: "icon", label: "設定を開く" },
    });
    expect(iconBtn?.code).toContain('size="icon"');
    expect(iconBtn?.code).toContain('aria-label="設定を開く"');

    const multiCombo = getStoryDocMeta("Forms/Combobox", {
      storyName: "Multiple",
      args: { multiple: true },
    });
    expect(multiCombo?.code).toContain("ComboboxChips");
    expect(multiCombo?.code).toContain("multiple");

    const pillTabs = getStoryDocMeta("Navigation/Tabs", {
      storyName: "Pill",
      args: { variant: "pill", orientation: "horizontal" },
    });
    expect(pillTabs?.code).toContain('variant="pill"');
  });
});
