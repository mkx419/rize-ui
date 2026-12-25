import adapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import { svelteDevtools } from "@sveltejs/vite-devtools-svelte";
import tailwindcss from "@tailwindcss/vite";
import { cn } from "cn/vite";
import { resolve } from "node:path";
import { defineConfig, lazyPlugins } from "vite-plus";

export default defineConfig({
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
  fmt: {
    ignorePatterns: ["skills/rize-ui/**"],
    sortTailwindcss: {
      stylesheet: "./src/routes/layout.css",
    },
  },
  staged: {
    "*": "vp check --fix",
  },
  plugins: lazyPlugins(() => [
    svelteDevtools(),
    tailwindcss(),
    sveltekit({
      compilerOptions: {
        runes: ({ filename }) =>
          filename.split(/[/\\]/).includes("node_modules") ? undefined : true,
      },
      adapter: adapter(),
      paths: {
        base: (process.env.BASE_PATH ?? "") as "" | `/${string}`,
      },
    }),
    cn({
      content: ["./src/**/*.{js,ts,svelte}"],
      out: "src/lib/cn-tables.ts",
    }),
  ]),
  test: {
    environment: "happy-dom",
    include: ["src/**/*.{test,spec}.{js,ts}"],
    setupFiles: ["./src/test/setup.ts"],
    css: false,
  },
  resolve: {
    conditions: process.env.VITEST ? ["browser"] : undefined,
    alias: [
      {
        find: /^cn$/,
        replacement: resolve("src/lib/cn.ts"),
      },
    ],
  },
  devtools: { apply: "serve", clientAuth: true },
});
