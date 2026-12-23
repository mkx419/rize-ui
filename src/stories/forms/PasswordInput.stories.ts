import type { Meta, StoryObj } from "@storybook/svelte-vite";

import PasswordInputStory from "./PasswordInputStory.svelte";

const meta = {
  title: "Forms/PasswordInput",
  component: PasswordInputStory,
  argTypes: {
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof PasswordInputStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { disabled: false },
};
