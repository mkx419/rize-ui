import type { Meta, StoryObj } from "@storybook/svelte-vite";

import ResizableStory from "./ResizableStory.svelte";

const meta = {
  title: "Layout/Resizable",
  component: ResizableStory,
  argTypes: {
    orientation: { control: "select", options: ["horizontal", "vertical"] },
    withHandle: { control: "boolean" },
  },
} satisfies Meta<typeof ResizableStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  args: { orientation: "horizontal", withHandle: true },
};

export const Vertical: Story = {
  args: { orientation: "vertical", withHandle: true },
};
