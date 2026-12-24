// @vitest-environment node
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { resolve } from "node:path";
import { build } from "vite-plus";
import { describe, expect, it } from "vite-plus/test";

const pkgDir = process.cwd();

async function bundleEntry(name: string, code: string) {
  const virtualId = `\0virtual:${name}`;
  const res = await build({
    configFile: false,
    logLevel: "silent",
    resolve: {
      conditions: ["svelte", "browser", "import", "default"],
      alias: [
        { find: /^@mkx419\/rize-ui$/, replacement: resolve(pkgDir, "dist/index.js") },
        {
          find: /^@mkx419\/rize-ui\/(.*)$/,
          replacement: resolve(pkgDir, "dist/components/$1/index.js"),
        },
      ],
    },
    plugins: [
      {
        name: "virtual-entry",
        resolveId(id) {
          if (id === virtualId) return id;
        },
        load(id) {
          if (id === virtualId) return code;
        },
      },
      svelte({ compilerOptions: { runes: true } }),
    ],
    build: {
      write: false,
      minify: false,
      rollupOptions: {
        input: virtualId,
        external: (id) =>
          id === "cn" ||
          id.startsWith("svelte") ||
          id.startsWith("@ui-sdk/") ||
          id.startsWith("@lucide/") ||
          id.startsWith("shiki") ||
          id.startsWith("tailwind-variants"),
      },
    },
  });

  const first = Array.isArray(res) ? res[0] : res;
  if (!first || !("output" in first)) {
    throw new Error(`Expected RolldownOutput for ${name}`);
  }
  const chunk = first.output[0];
  if (!chunk || chunk.type !== "chunk") {
    throw new Error(`Expected chunk output for ${name}`);
  }

  const modules = Object.keys(chunk.modules)
    .filter((m) => !m.startsWith("\0"))
    .map((m) => m.replaceAll("\\", "/").replace(`${pkgDir.replaceAll("\\", "/")}/`, ""));

  return {
    code: chunk.code,
    modules,
    imports: chunk.imports,
  };
}

describe("rize-ui tree-shaking", () => {
  it("tree-shakes barrel import of Button identically to subpath import", async () => {
    const barrel = await bundleEntry(
      "barrel-button",
      'import { Button } from "@mkx419/rize-ui"; console.log(Button);',
    );
    const subpath = await bundleEntry(
      "subpath-button",
      'import { Button } from "@mkx419/rize-ui/button"; console.log(Button);',
    );

    expect(barrel.modules).toEqual(subpath.modules);
    expect(barrel.imports).toEqual(subpath.imports);
    expect(barrel.modules.some((m) => m.includes("calendar"))).toBe(false);
    expect(barrel.modules.some((m) => m.includes("color-picker"))).toBe(false);
    expect(barrel.modules.some((m) => m.includes("carousel"))).toBe(false);
    expect(barrel.modules.some((m) => m.includes("tree"))).toBe(false);
    expect(barrel.modules.some((m) => m.includes("toast"))).toBe(false);
    expect(barrel.imports).toContain("@ui-sdk/svelte/button");
    expect(barrel.imports.some((i) => i.startsWith("@lucide/"))).toBe(false);
    expect(barrel.imports.some((i) => i.startsWith("shiki"))).toBe(false);
  });

  it("excludes tailwind-variants and @ui-sdk from variantless pure components like Kbd", async () => {
    const barrel = await bundleEntry(
      "barrel-kbd",
      'import { Kbd } from "@mkx419/rize-ui"; console.log(Kbd);',
    );
    const subpath = await bundleEntry(
      "subpath-kbd",
      'import { Kbd } from "@mkx419/rize-ui/kbd"; console.log(Kbd);',
    );

    expect(barrel.modules).toEqual(subpath.modules);
    expect(barrel.imports).toEqual(subpath.imports);
    expect(barrel.imports.some((i) => i.startsWith("tailwind-variants"))).toBe(false);
    expect(barrel.imports.some((i) => i.startsWith("@ui-sdk/"))).toBe(false);
    expect(barrel.imports.some((i) => i.startsWith("shiki"))).toBe(false);
    expect(barrel.imports).toContain("cn");
  });

  it("shares CalendarBody between Calendar and DatePicker without pulling unrelated components", async () => {
    const calendar = await bundleEntry(
      "barrel-calendar",
      'import { Calendar } from "@mkx419/rize-ui"; console.log(Calendar);',
    );

    expect(calendar.modules.some((m) => m.includes("CalendarBody.svelte"))).toBe(true);
    expect(calendar.modules.some((m) => m.includes("DatePicker.svelte"))).toBe(false);
    expect(calendar.modules.some((m) => m.includes("ColorPicker"))).toBe(false);
    expect(calendar.imports.some((i) => i.startsWith("tailwind-variants"))).toBe(false);
  });
});
