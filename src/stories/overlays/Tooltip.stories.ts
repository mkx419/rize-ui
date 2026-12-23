import type { Meta, StoryObj } from "@storybook/svelte-vite";

import TooltipStory from "./TooltipStory.svelte";

const meta = {
  title: "Overlays/Tooltip",
  component: TooltipStory,
  argTypes: {
    side: { control: "select", options: ["top", "bottom", "left", "right"] },
  },
} satisfies Meta<typeof TooltipStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { side: "top" },
};
