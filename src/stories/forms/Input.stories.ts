import type { Meta, StoryObj } from "@storybook/svelte-vite";

import InputStory from "./InputStory.svelte";

const meta = {
  title: "Forms/Input",
  component: InputStory,
  argTypes: {
    size: { control: "select", options: ["lg", "md", "sm"] },
    disabled: { control: "boolean" },
    readonly: { control: "boolean" },
    placeholder: { control: "text" },
  },
} satisfies Meta<typeof InputStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { mode: "playground", size: "md", disabled: false, readonly: false },
};

export const WithInputGroup: Story = {
  args: { mode: "group" },
};

export const AllSizes: Story = {
  args: { mode: "sizes" },
};
