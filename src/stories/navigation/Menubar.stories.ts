import type { Meta, StoryObj } from "@storybook/svelte-vite";

import MenubarStory from "./MenubarStory.svelte";

const meta = {
  title: "Navigation/Menubar",
  component: MenubarStory,
} satisfies Meta<typeof MenubarStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ApplicationMenu: Story = {};
