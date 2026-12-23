import type { Meta, StoryObj } from "@storybook/svelte-vite";

import PopoverStory from "./PopoverStory.svelte";

const meta = {
  title: "Overlays/Popover",
  component: PopoverStory,
  argTypes: {
    side: { control: "select", options: ["top", "bottom", "left", "right"] },
    align: { control: "select", options: ["start", "center", "end"] },
  },
} satisfies Meta<typeof PopoverStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { side: "bottom", align: "start" },
};
