import type { Meta, StoryObj } from "@storybook/svelte-vite";

import CalendarStory from "./CalendarStory.svelte";

const meta = {
  title: "Forms/Calendar",
  component: CalendarStory,
  argTypes: {
    mode: { control: "select", options: ["single", "range"] },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof CalendarStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {
  args: { mode: "single", disabled: false },
};

export const Range: Story = {
  args: { mode: "range", disabled: false },
};
