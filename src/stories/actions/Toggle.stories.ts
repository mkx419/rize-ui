import type { Meta, StoryObj } from "@storybook/svelte-vite";

import ToggleStory from "./ToggleStory.svelte";

const meta = {
  title: "Actions/Toggle",
  component: ToggleStory,
  argTypes: {
    variant: { control: "select", options: ["default", "outline"] },
    size: { control: "select", options: ["lg", "md", "sm"] },
    disabled: { control: "boolean" },
    multiple: { control: "boolean" },
  },
} satisfies Meta<typeof ToggleStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {
  args: { mode: "single", variant: "outline", size: "md", disabled: false },
};

export const Group: Story = {
  args: { mode: "group", multiple: true, size: "md", disabled: false },
};
