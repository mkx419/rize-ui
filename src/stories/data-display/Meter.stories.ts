import type { Meta, StoryObj } from "@storybook/svelte-vite";

import MeterStory from "./MeterStory.svelte";

const meta = {
  title: "Data Display/Meter",
  component: MeterStory,
  argTypes: {
    value: { control: { type: "range", min: 0, max: 100, step: 1 } },
  },
} satisfies Meta<typeof MeterStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { value: 68 },
};

export const Thresholds: Story = {
  args: { mode: "thresholds" },
};
