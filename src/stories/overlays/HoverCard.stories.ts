import type { Meta, StoryObj } from "@storybook/svelte-vite";

import HoverCardStory from "./HoverCardStory.svelte";

const meta = {
  title: "Overlays/HoverCard",
  component: HoverCardStory,
} satisfies Meta<typeof HoverCardStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
