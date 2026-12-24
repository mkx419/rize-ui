import type { Meta, StoryObj } from "@storybook/svelte-vite";

import CodeBlockStory from "./CodeBlockStory.svelte";

const meta = {
  title: "Data Display/CodeBlock",
  component: CodeBlockStory,
  argTypes: {
    showLineNumbers: { control: "boolean" },
    showLang: { control: "boolean" },
    copyable: { control: "boolean" },
  },
} satisfies Meta<typeof CodeBlockStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithHeader: Story = {
  args: {
    mode: "svelte",
    showLineNumbers: true,
    showLang: true,
    copyable: true,
  },
};

export const CompactCommand: Story = {
  args: {
    mode: "command",
    showLineNumbers: false,
    showLang: false,
    copyable: true,
  },
};
