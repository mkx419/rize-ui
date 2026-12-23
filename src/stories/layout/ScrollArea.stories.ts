import type { Meta, StoryObj } from "@storybook/svelte-vite";

import ScrollAreaStory from "./ScrollAreaStory.svelte";

const meta = {
  title: "Layout/ScrollArea",
  component: ScrollAreaStory,
} satisfies Meta<typeof ScrollAreaStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Vertical: Story = {};
