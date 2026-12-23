import type { Meta, StoryObj } from "@storybook/svelte-vite";

import EmptyStory from "./EmptyStory.svelte";

const meta = {
  title: "Data Display/Empty",
  component: EmptyStory,
} satisfies Meta<typeof EmptyStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
