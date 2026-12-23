import type { Meta, StoryObj } from "@storybook/svelte-vite";

import ToastStory from "./ToastStory.svelte";

const meta = {
  title: "Feedback/Toast",
  component: ToastStory,
} satisfies Meta<typeof ToastStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
