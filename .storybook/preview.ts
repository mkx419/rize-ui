/// <reference types="vite/client" />
import type { Preview } from "@storybook/svelte-vite";

import "../src/lib/styles.css";
import ThemeDecorator from "./ThemeDecorator.svelte";

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "カラーモード",
      toolbar: {
        title: "Theme",
        icon: "mirror",
        items: [
          { value: "light", title: "ライトモード" },
          { value: "dark", title: "ダークモード" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "light",
  },
  decorators: [
    (_story, context) => ({
      Component: ThemeDecorator,
      props: {
        theme: context.globals.theme === "dark" ? "dark" : "light",
        storyTitle: context.title,
        storyName: context.name,
        storyArgs: context.args,
      },
    }),
  ],
  parameters: {
    layout: "fullscreen",
    options: {
      storySort: {
        order: [
          "Foundations",
          ["Introduction", "Color System (APCA)", "Typography"],
          "Actions",
          "Forms",
          "Layout",
          "Navigation",
          "Data Display",
          "Feedback",
          "Overlays",
        ],
      },
    },
  },
};

export default preview;
