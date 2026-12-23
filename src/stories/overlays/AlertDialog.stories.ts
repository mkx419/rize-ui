import type { Meta, StoryObj } from "@storybook/svelte-vite";

import AlertDialogStory from "./AlertDialogStory.svelte";

const meta = {
  title: "Overlays/AlertDialog",
  component: AlertDialogStory,
} satisfies Meta<typeof AlertDialogStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
