<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const tabsTab = /* @__PURE__ */ tv({
    base: [
      "inline-flex cursor-pointer select-none items-center justify-center gap-1.5 text-ui font-medium text-neutral-fg-muted transition-colors",
      "hover:text-neutral-fg",
      "data-disabled:cursor-not-allowed data-disabled:text-neutral-fg-disabled data-disabled:opacity-60",
    ],
    variants: {
      variant: {
        underline: [
          "px-4 py-2.5",
          "hover:bg-neutral-bg-subtle/60",
          "data-selected:text-primary-fg",
          "data-[orientation=vertical]:justify-start",
        ],
        pill: [
          "min-h-8 rounded-md px-3.5 py-1.5",
          "data-selected:text-neutral-fg",
        ],
      },
    },
    defaultVariants: {
      variant: "underline",
    },
  });
</script>

<script lang="ts">
  import { TabsTab as UiTabsTab } from "@ui-sdk/svelte/tabs";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";
  import { getTabsVariant } from "./context.js";

  const variantFromContext = getTabsVariant();

  let {
    variant,
    class: className,
    ...rest
  }: Props<typeof UiTabsTab, typeof tabsTab> = $props();

  const resolvedVariant = $derived(variant ?? variantFromContext());
</script>

<UiTabsTab
  class={cn(tabsTab({ variant: resolvedVariant }), className)}
  {...rest}
/>
