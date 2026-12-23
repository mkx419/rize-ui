import type { Meta, StoryObj } from "@storybook/svelte-vite";

import CarouselStory from "./CarouselStory.svelte";

const meta = {
  title: "Navigation/Carousel",
  component: CarouselStory,
  argTypes: {
    loop: { control: "boolean" },
  },
} satisfies Meta<typeof CarouselStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { loop: false },
};

export const Looping: Story = {
  args: { loop: true },
};
