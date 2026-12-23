import type { Meta, StoryObj } from "@storybook/svelte-vite";

import Introduction from "./Introduction.svelte";

const meta = {
  title: "Foundations/Introduction",
  component: Introduction,
} satisfies Meta<typeof Introduction>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {};
