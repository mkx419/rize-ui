import type { Meta, StoryObj } from "@storybook/svelte-vite";

import CheckboxStory from "./CheckboxStory.svelte";

const meta = {
  title: "Forms/Checkbox",
  component: CheckboxStory,
  argTypes: {
    size: { control: "select", options: ["lg", "md", "sm"] },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof CheckboxStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {
  args: { mode: "single", size: "md", disabled: false },
};

export const GroupWithSelectAll: Story = {
  args: { mode: "group", size: "md", disabled: false },
};
