import type { Meta, StoryObj } from "@storybook/svelte-vite";

import RadioStory from "./RadioStory.svelte";

const meta = {
  title: "Forms/Radio",
  component: RadioStory,
  argTypes: {
    orientation: { control: "select", options: ["vertical", "horizontal"] },
    size: { control: "select", options: ["lg", "md", "sm"] },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof RadioStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Vertical: Story = {
  args: { orientation: "vertical", size: "md", disabled: false },
};

export const Horizontal: Story = {
  args: { orientation: "horizontal", size: "md", disabled: false },
};
