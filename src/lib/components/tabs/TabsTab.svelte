<!--
@component
`TabsTab` — 関連パネルを切り替えるタブコンポーネント。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/tabs
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-tabs--underline
-->

<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const tabsTab = /* @__PURE__ */ tv({
    base: [
      "relative inline-flex cursor-pointer select-none items-center justify-center gap-1.5 border border-transparent text-ui font-normal text-neutral-fg-muted transition-colors",
      "hover:text-neutral-fg",
      "data-selected:z-1 data-selected:bg-neutral-bg data-selected:[background-image:none] data-selected:font-bold data-selected:text-neutral-fg",
      "data-selected:before:pointer-events-none data-selected:before:absolute data-selected:before:-inset-x-px data-selected:before:-top-px data-selected:before:h-0.5 data-selected:before:bg-primary-solid data-selected:before:content-['']",
      "data-[orientation=vertical]:data-selected:before:inset-x-auto data-[orientation=vertical]:data-selected:before:-inset-y-px data-[orientation=vertical]:data-selected:before:-start-px data-[orientation=vertical]:data-selected:before:h-auto data-[orientation=vertical]:data-selected:before:w-0.5",
      "data-disabled:cursor-not-allowed data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:font-normal data-disabled:text-neutral-fg-disabled",
    ],
    variants: {
      variant: {
        underline: [
          "-mb-px border-e-neutral-border px-4 py-2.5",
          "data-selected:border-b-neutral-bg",
          "data-[orientation=vertical]:mb-0 data-[orientation=vertical]:-me-px data-[orientation=vertical]:justify-start data-[orientation=vertical]:border-e-transparent data-[orientation=vertical]:border-b-neutral-border",
          "data-[orientation=vertical]:data-selected:border-e-neutral-bg data-[orientation=vertical]:data-selected:border-b-neutral-border",
        ],
        pill: [
          "min-h-8 overflow-hidden rounded-xs px-3.5 py-1.5",
          "data-selected:border-neutral-border",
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
