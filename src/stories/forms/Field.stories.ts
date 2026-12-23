import type { Meta, StoryObj } from "@storybook/svelte-vite";

import FieldStory from "./FieldStory.svelte";

const meta = {
  title: "Forms/Field",
  component: FieldStory,
  argTypes: {
    requirement: { control: "select", options: ["required", "optional"] },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof FieldStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { mode: "default", requirement: "required", disabled: false },
};

export const Invalid: Story = {
  args: { mode: "invalid", requirement: "required", disabled: false },
};

export const WithFieldSet: Story = {
  args: { mode: "fieldset", disabled: false },
};
