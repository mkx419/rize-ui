import type { Meta, StoryObj } from "@storybook/svelte-vite";

import DateInputStory from "./DateInputStory.svelte";

const meta = {
  title: "Forms/DateInput",
  component: DateInputStory,
  argTypes: {
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof DateInputStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { disabled: false },
};
