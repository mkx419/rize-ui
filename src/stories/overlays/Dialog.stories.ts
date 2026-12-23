import type { Meta, StoryObj } from "@storybook/svelte-vite";

import DialogStory from "./DialogStory.svelte";

const meta = {
  title: "Overlays/Dialog",
  component: DialogStory,
  argTypes: {
    showClose: { control: "boolean" },
  },
} satisfies Meta<typeof DialogStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { showClose: true },
};
