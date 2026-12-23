import type { Meta, StoryObj } from "@storybook/svelte-vite";

import AutocompleteStory from "./AutocompleteStory.svelte";

const meta = {
  title: "Forms/Autocomplete",
  component: AutocompleteStory,
  argTypes: {
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof AutocompleteStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { disabled: false },
};
