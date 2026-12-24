import type { Meta, StoryObj } from "@storybook/svelte-vite";

import BadgeStory from "./BadgeStory.svelte";

const meta = {
  title: "Data Display/Badge",
  component: BadgeStory,
  argTypes: {
    variant: { control: "select", options: ["subtle", "solid", "outline", "dot"] },
    color: {
      control: "select",
      options: ["neutral", "primary", "info", "success", "warning", "danger"],
    },
    size: { control: "select", options: ["md", "sm"] },
    dot: { control: "boolean" },
    label: { control: "text" },
  },
} satisfies Meta<typeof BadgeStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    mode: "playground",
    variant: "dot",
    color: "primary",
    size: "md",
    dot: false,
    label: "公開中",
  },
};

export const AllVariants: Story = {
  args: { mode: "matrix" },
};

export const WithDot: Story = {
  args: { mode: "dot" },
};
