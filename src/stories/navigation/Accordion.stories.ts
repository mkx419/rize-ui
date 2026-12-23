import type { Meta, StoryObj } from "@storybook/svelte-vite";

import AccordionStory from "./AccordionStory.svelte";

const meta = {
  title: "Navigation/Accordion",
  component: AccordionStory,
  argTypes: {
    multiple: { control: "boolean" },
  },
} satisfies Meta<typeof AccordionStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = { args: { multiple: false } };
export const Multiple: Story = { args: { multiple: true } };
