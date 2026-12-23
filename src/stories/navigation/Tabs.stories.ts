import type { Meta, StoryObj } from "@storybook/svelte-vite";

import TabsStory from "./TabsStory.svelte";

const meta = {
  title: "Navigation/Tabs",
  component: TabsStory,
  argTypes: {
    variant: { control: "select", options: ["underline", "pill"] },
    orientation: { control: "select", options: ["horizontal", "vertical"] },
  },
} satisfies Meta<typeof TabsStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Underline: Story = {
  args: { variant: "underline", orientation: "horizontal" },
};

export const Pill: Story = {
  args: { variant: "pill", orientation: "horizontal" },
};

export const Vertical: Story = {
  args: { variant: "underline", orientation: "vertical" },
};
