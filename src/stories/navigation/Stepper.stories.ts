import type { Meta, StoryObj } from "@storybook/svelte-vite";

import StepperStory from "./StepperStory.svelte";

const meta = {
  title: "Navigation/Stepper",
  component: StepperStory,
  argTypes: {
    orientation: { control: "select", options: ["horizontal", "vertical"] },
    linear: { control: "boolean" },
  },
} satisfies Meta<typeof StepperStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  args: { orientation: "horizontal", linear: true },
};

export const Vertical: Story = {
  args: { orientation: "vertical", linear: false },
};
