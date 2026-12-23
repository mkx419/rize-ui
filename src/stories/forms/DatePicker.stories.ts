import type { Meta, StoryObj } from "@storybook/svelte-vite";

import DatePickerStory from "./DatePickerStory.svelte";

const meta = {
  title: "Forms/DatePicker",
  component: DatePickerStory,
  argTypes: {
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof DatePickerStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { disabled: false },
};
