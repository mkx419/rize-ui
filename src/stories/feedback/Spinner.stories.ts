import type { Meta, StoryObj } from "@storybook/svelte-vite";

import SpinnerStory from "./SpinnerStory.svelte";

const meta = {
  title: "Feedback/Spinner",
  component: SpinnerStory,
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof SpinnerStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sizes: Story = {
  args: { mode: "all" },
};

export const Single: Story = {
  args: { mode: "single", size: "md" },
};
