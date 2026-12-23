import type { Meta, StoryObj } from "@storybook/svelte-vite";

import SelectStory from "./SelectStory.svelte";

const meta = {
  title: "Forms/Select",
  component: SelectStory,
  argTypes: {
    size: { control: "select", options: ["lg", "md", "sm"] },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof SelectStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: { mode: "basic", size: "md", disabled: false },
};

export const WithGroups: Story = {
  args: { mode: "grouped", size: "md", disabled: false },
};
