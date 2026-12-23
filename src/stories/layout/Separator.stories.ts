import type { Meta, StoryObj } from "@storybook/svelte-vite";

import SeparatorStory from "./SeparatorStory.svelte";

const meta = {
  title: "Layout/Separator",
  component: SeparatorStory,
} satisfies Meta<typeof SeparatorStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
