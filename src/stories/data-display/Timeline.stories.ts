import type { Meta, StoryObj } from "@storybook/svelte-vite";

import TimelineStory from "./TimelineStory.svelte";

const meta = {
  title: "Data Display/Timeline",
  component: TimelineStory,
} satisfies Meta<typeof TimelineStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ApplicationHistory: Story = {};
