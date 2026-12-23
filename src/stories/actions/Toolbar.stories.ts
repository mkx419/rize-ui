import type { Meta, StoryObj } from "@storybook/svelte-vite";

import ToolbarStory from "./ToolbarStory.svelte";

const meta = {
  title: "Actions/Toolbar",
  component: ToolbarStory,
  argTypes: {
    orientation: { control: "select", options: ["horizontal", "vertical"] },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof ToolbarStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  args: { orientation: "horizontal", disabled: false },
};

export const Vertical: Story = {
  args: { orientation: "vertical", disabled: false },
};
