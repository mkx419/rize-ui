import type { Meta, StoryObj } from "@storybook/svelte-vite";

import CommandStory from "./CommandStory.svelte";

const meta = {
  title: "Overlays/Command",
  component: CommandStory,
} satisfies Meta<typeof CommandStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Palette: Story = {};
