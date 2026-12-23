import type { Meta, StoryObj } from "@storybook/svelte-vite";

import BreadcrumbStory from "./BreadcrumbStory.svelte";

const meta = {
  title: "Navigation/Breadcrumb",
  component: BreadcrumbStory,
} satisfies Meta<typeof BreadcrumbStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
