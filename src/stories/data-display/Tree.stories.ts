import type { Meta, StoryObj } from "@storybook/svelte-vite";

import TreeStory from "./TreeStory.svelte";

const meta = {
  title: "Data Display/Tree",
  component: TreeStory,
} satisfies Meta<typeof TreeStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FileExplorer: Story = {};
