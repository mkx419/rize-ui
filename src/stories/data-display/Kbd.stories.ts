import type { Meta, StoryObj } from "@storybook/svelte-vite";

import KbdStory from "./KbdStory.svelte";

const meta = {
  title: "Data Display/Kbd",
  component: KbdStory,
} satisfies Meta<typeof KbdStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Shortcuts: Story = {};
