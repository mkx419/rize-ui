import type { Meta, StoryObj } from "@storybook/svelte-vite";

import Typography from "./Typography.svelte";

const meta = {
  title: "Foundations/Typography",
  component: Typography,
} satisfies Meta<typeof Typography>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TypeScale: Story = {};
