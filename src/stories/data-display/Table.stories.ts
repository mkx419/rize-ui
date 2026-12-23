import type { Meta, StoryObj } from "@storybook/svelte-vite";

import TableStory from "./TableStory.svelte";

const meta = {
  title: "Data Display/Table",
  component: TableStory,
} satisfies Meta<typeof TableStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
