import type { Meta, StoryObj } from "@storybook/svelte-vite";

import PaginationStory from "./PaginationStory.svelte";

const meta = {
  title: "Navigation/Pagination",
  component: PaginationStory,
  argTypes: {
    pageCount: { control: { type: "number", min: 1, max: 30 } },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof PaginationStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { pageCount: 10, disabled: false },
};
