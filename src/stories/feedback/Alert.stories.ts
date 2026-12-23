import type { Meta, StoryObj } from "@storybook/svelte-vite";

import AlertStory from "./AlertStory.svelte";

const meta = {
  title: "Feedback/Alert",
  component: AlertStory,
  argTypes: {
    variant: { control: "select", options: ["outline", "subtle"] },
    color: {
      control: "select",
      options: ["neutral", "info", "success", "warning", "danger"],
    },
    title: { control: "text" },
    description: { control: "text" },
  },
} satisfies Meta<typeof AlertStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { mode: "playground", variant: "outline", color: "info" },
};

export const AllColorsOutline: Story = {
  args: { mode: "all", variant: "outline" },
};

export const AllColorsSubtle: Story = {
  args: { mode: "all", variant: "subtle" },
};
