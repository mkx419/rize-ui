import type { Meta, StoryObj } from "@storybook/svelte-vite";

import FileInputStory from "./FileInputStory.svelte";

const meta = {
  title: "Forms/FileInput",
  component: FileInputStory,
  argTypes: {
    multiple: { control: "boolean" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof FileInputStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Dropzone: Story = {
  args: { multiple: true, disabled: false },
};
