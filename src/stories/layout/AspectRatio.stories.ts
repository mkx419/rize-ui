import type { Meta, StoryObj } from "@storybook/svelte-vite";

import AspectRatioStory from "./AspectRatioStory.svelte";

const meta = {
  title: "Layout/AspectRatio",
  component: AspectRatioStory,
  argTypes: {
    ratio: { control: "select", options: [16 / 9, 4 / 3, 1, 21 / 9] },
  },
} satisfies Meta<typeof AspectRatioStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Widescreen: Story = {
  args: { ratio: 16 / 9 },
};

export const Square: Story = {
  args: { ratio: 1 },
};
