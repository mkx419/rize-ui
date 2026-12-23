import type { Meta, StoryObj } from "@storybook/svelte-vite";

import ButtonStory from "./ButtonStory.svelte";

const meta = {
  title: "Actions/Button",
  component: ButtonStory,
  argTypes: {
    variant: {
      control: "select",
      options: ["solid", "subtle", "outline", "text"],
    },
    color: {
      control: "select",
      options: ["neutral", "primary", "danger"],
    },
    size: {
      control: "select",
      options: ["lg", "md", "sm"],
    },
    disabled: { control: "boolean" },
    label: { control: "text" },
  },
} satisfies Meta<typeof ButtonStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    variant: "solid",
    color: "primary",
    size: "md",
    disabled: false,
    label: "申請する",
  },
};

export const AllVariants: Story = {
  args: {
    showMatrix: true,
  },
};
