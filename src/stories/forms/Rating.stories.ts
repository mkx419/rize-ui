import type { Meta, StoryObj } from "@storybook/svelte-vite";

import RatingStory from "./RatingStory.svelte";

const meta = {
  title: "Forms/Rating",
  component: RatingStory,
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    precision: { control: "select", options: [1, 0.5] },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof RatingStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { size: "md", precision: 1, disabled: false },
};

export const HalfSteps: Story = {
  args: { size: "lg", precision: 0.5, disabled: false },
};
