import type { Meta, StoryObj } from "@storybook/svelte-vite";

import ColorPickerStory from "./ColorPickerStory.svelte";

const meta = {
  title: "Forms/ColorPicker",
  component: ColorPickerStory,
  argTypes: {
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof ColorPickerStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { disabled: false },
};
