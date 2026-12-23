import type { Meta, StoryObj } from "@storybook/svelte-vite";

import SwitchStory from "./SwitchStory.svelte";

const meta = {
  title: "Forms/Switch",
  component: SwitchStory,
  argTypes: {
    size: { control: "select", options: ["lg", "md", "sm"] },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof SwitchStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { mode: "playground", size: "md", disabled: false },
};

export const AllSizes: Story = {
  args: { mode: "sizes" },
};
