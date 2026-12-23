import type { Meta, StoryObj } from "@storybook/svelte-vite";

import AvatarStory from "./AvatarStory.svelte";

const meta = {
  title: "Data Display/Avatar",
  component: AvatarStory,
  argTypes: {
    size: { control: "select", options: ["lg", "md", "sm"] },
    fallback: { control: "text" },
  },
} satisfies Meta<typeof AvatarStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { mode: "playground", size: "md", fallback: "山田" },
};

export const AllSizes: Story = {
  args: { mode: "sizes" },
};
