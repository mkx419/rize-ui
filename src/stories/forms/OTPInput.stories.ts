import type { Meta, StoryObj } from "@storybook/svelte-vite";

import OTPInputStory from "./OTPInputStory.svelte";

const meta = {
  title: "Forms/OTPInput",
  component: OTPInputStory,
  argTypes: {
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof OTPInputStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SixDigits: Story = {
  args: { disabled: false },
};
