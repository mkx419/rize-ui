import type { Meta, StoryObj } from "@storybook/svelte-vite";

import ColorSystem from "./ColorSystem.svelte";

const meta = {
  title: "Foundations/Color System (APCA)",
  component: ColorSystem,
} satisfies Meta<typeof ColorSystem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PaletteAndContrast: Story = {};
