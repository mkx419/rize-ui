import type { Meta, StoryObj } from "@storybook/svelte-vite";

import DrawerStory from "./DrawerStory.svelte";

const meta = {
  title: "Overlays/Drawer",
  component: DrawerStory,
  argTypes: {
    side: { control: "select", options: ["right", "left", "bottom", "top"] },
  },
} satisfies Meta<typeof DrawerStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Right: Story = { args: { side: "right" } };
export const Bottom: Story = { args: { side: "bottom" } };
