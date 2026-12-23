import type { Meta, StoryObj } from "@storybook/svelte-vite";

import MenuStory from "./MenuStory.svelte";

const meta = {
  title: "Overlays/Menu",
  component: MenuStory,
} satisfies Meta<typeof MenuStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
