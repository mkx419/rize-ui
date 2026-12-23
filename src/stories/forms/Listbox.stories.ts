import type { Meta, StoryObj } from "@storybook/svelte-vite";

import ListboxStory from "./ListboxStory.svelte";

const meta = {
  title: "Forms/Listbox",
  component: ListboxStory,
  argTypes: {
    multiple: { control: "boolean" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof ListboxStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {
  args: { multiple: false, disabled: false },
};

export const Multiple: Story = {
  args: { multiple: true, disabled: false },
};
