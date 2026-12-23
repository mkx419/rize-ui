import type { Meta, StoryObj } from "@storybook/svelte-vite";

import TextareaStory from "./TextareaStory.svelte";

const meta = {
  title: "Forms/Textarea",
  component: TextareaStory,
  argTypes: {
    size: { control: "select", options: ["lg", "md", "sm"] },
    autoResize: { control: "boolean" },
    disabled: { control: "boolean" },
    placeholder: { control: "text" },
  },
} satisfies Meta<typeof TextareaStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { size: "md", autoResize: true, disabled: false },
};
