import type { Meta, StoryObj } from "@storybook/svelte-vite";

import TimeInputStory from "./TimeInputStory.svelte";

const meta = {
  title: "Forms/TimeInput",
  component: TimeInputStory,
  argTypes: {
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof TimeInputStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { disabled: false },
};
