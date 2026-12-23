import type { Meta, StoryObj } from "@storybook/svelte-vite";

import LabelStory from "./LabelStory.svelte";

const meta = {
  title: "Forms/Label",
  component: LabelStory,
} satisfies Meta<typeof LabelStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
