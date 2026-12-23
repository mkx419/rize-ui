import type { Meta, StoryObj } from "@storybook/svelte-vite";

import CardStory from "./CardStory.svelte";

const meta = {
  title: "Layout/Card",
  component: CardStory,
  argTypes: {
    elevation: { control: "select", options: ["flat", "sm", "md"] },
  },
} satisfies Meta<typeof CardStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Flat: Story = {
  args: { elevation: "flat" },
};

export const Elevated: Story = {
  args: { elevation: "md" },
};
