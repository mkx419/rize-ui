import type { Meta, StoryObj } from "@storybook/svelte-vite";

import ProgressStory from "./ProgressStory.svelte";

const meta = {
  title: "Feedback/Progress",
  component: ProgressStory,
  argTypes: {
    value: { control: { type: "range", min: 0, max: 100, step: 5 } },
    indeterminate: { control: "boolean" },
  },
} satisfies Meta<typeof ProgressStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Determinate: Story = {
  args: { value: 65, indeterminate: false },
};

export const Indeterminate: Story = {
  args: { indeterminate: true },
};
