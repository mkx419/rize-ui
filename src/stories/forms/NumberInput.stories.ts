import type { Meta, StoryObj } from "@storybook/svelte-vite";

import NumberInputStory from "./NumberInputStory.svelte";

const meta = {
  title: "Forms/NumberInput",
  component: NumberInputStory,
  argTypes: {
    disabled: { control: "boolean" },
    step: { control: "number" },
  },
} satisfies Meta<typeof NumberInputStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { disabled: false, step: 1 },
};
