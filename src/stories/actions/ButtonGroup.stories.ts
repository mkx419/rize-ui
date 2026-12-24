import type { Meta, StoryObj } from "@storybook/svelte-vite";

import ButtonGroupStory from "./ButtonGroupStory.svelte";

const meta = {
  title: "Actions/ButtonGroup",
  component: ButtonGroupStory,
  argTypes: {
    size: { control: "select", options: ["md", "sm"] },
  },
} satisfies Meta<typeof ButtonGroupStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { mode: "default", size: "md" },
};

export const Icons: Story = {
  args: { mode: "icons", size: "md" },
};

export const SplitButton: Story = {
  args: { mode: "split", size: "md" },
};

export const Vertical: Story = {
  args: { mode: "vertical", size: "md" },
};
