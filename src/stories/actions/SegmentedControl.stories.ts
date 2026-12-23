import type { Meta, StoryObj } from "@storybook/svelte-vite";

import SegmentedControlStory from "./SegmentedControlStory.svelte";

const meta = {
  title: "Actions/SegmentedControl",
  component: SegmentedControlStory,
  argTypes: {
    orientation: { control: "select", options: ["horizontal", "vertical"] },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof SegmentedControlStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  args: { orientation: "horizontal", disabled: false },
};

export const Vertical: Story = {
  args: { orientation: "vertical", disabled: false },
};
