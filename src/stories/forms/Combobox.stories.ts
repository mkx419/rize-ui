import type { Meta, StoryObj } from "@storybook/svelte-vite";

import ComboboxStory from "./ComboboxStory.svelte";

const meta = {
  title: "Forms/Combobox",
  component: ComboboxStory,
  argTypes: {
    multiple: { control: "boolean" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof ComboboxStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {
  args: { multiple: false, disabled: false },
};

export const Multiple: Story = {
  args: { multiple: true, disabled: false },
};
