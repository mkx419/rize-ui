import type { Meta, StoryObj } from "@storybook/svelte-vite";

import NavigationMenuStory from "./NavigationMenuStory.svelte";

const meta = {
  title: "Navigation/NavigationMenu",
  component: NavigationMenuStory,
} satisfies Meta<typeof NavigationMenuStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
