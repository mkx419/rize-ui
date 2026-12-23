import type { Meta, StoryObj } from "@storybook/svelte-vite";

import CollapsibleStory from "./CollapsibleStory.svelte";

const meta = {
  title: "Layout/Collapsible",
  component: CollapsibleStory,
  argTypes: {
    defaultOpen: { control: "boolean" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof CollapsibleStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { defaultOpen: false, disabled: false },
};

export const InitiallyOpen: Story = {
  args: { defaultOpen: true, disabled: false },
};
