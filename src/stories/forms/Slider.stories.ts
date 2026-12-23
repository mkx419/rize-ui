import type { Meta, StoryObj } from "@storybook/svelte-vite";

import SliderStory from "./SliderStory.svelte";

const meta = {
  title: "Forms/Slider",
  component: SliderStory,
  argTypes: {
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof SliderStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {
  args: { mode: "single", disabled: false },
};

export const Range: Story = {
  args: { mode: "range", disabled: false },
};

export const Vertical: Story = {
  args: { mode: "vertical", disabled: false },
};
