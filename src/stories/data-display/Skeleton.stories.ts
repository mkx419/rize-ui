import type { Meta, StoryObj } from "@storybook/svelte-vite";

import SkeletonStory from "./SkeletonStory.svelte";

const meta = {
  title: "Data Display/Skeleton",
  component: SkeletonStory,
} satisfies Meta<typeof SkeletonStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CardPlaceholder: Story = {};
