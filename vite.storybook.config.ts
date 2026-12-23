import { svelte } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import { cn } from "cn/vite";
import { resolve } from "node:path";
import { defineConfig } from "vite-plus";

export default defineConfig({
  plugins: [
    tailwindcss(),
    svelte({
      compilerOptions: {
        runes: ({ filename }) =>
          filename.split(/[/\\]/).includes("node_modules") ? undefined : true,
      },
    }),
    cn({
      content: ["./src/**/*.{js,ts,svelte}"],
      out: "src/lib/cn-tables.ts",
    }),
  ],
  resolve: {
    alias: [
      {
        find: /^cn$/,
        replacement: resolve("src/lib/cn.ts"),
      },
    ],
  },
});
