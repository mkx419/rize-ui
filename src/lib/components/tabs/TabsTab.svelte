<!--
@component
`TabsTab` — 関連パネルを切り替えるタブコンポーネント。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/tabs
- Docs: https://mkx419.github.io/rize-ui/components/tabs/
-->

<script module lang="ts">
  import { DISABLED_SURFACE } from "#lib/internal/styles.js";
  import { tv } from "#lib/utils.js";

  const tabsTab = /* @__PURE__ */ tv({
    base: [
      "relative inline-flex cursor-pointer select-none items-center justify-center gap-1.5 border border-transparent text-ui font-medium text-neutral-fg-muted transition-colors",
      "hover:text-neutral-fg",
      "data-selected:not-data-disabled:z-1 data-selected:not-data-disabled:bg-neutral-bg data-selected:not-data-disabled:text-neutral-fg",
      "data-selected:not-data-disabled:before:pointer-events-none data-selected:not-data-disabled:before:absolute data-selected:not-data-disabled:before:bg-primary-solid data-selected:not-data-disabled:before:content-['']",
      `data-disabled:cursor-not-allowed ${DISABLED_SURFACE}`,
    ],
    variants: {
      /** タブ個別の表示スタイル（省略時は親の TabsList の variant を継承）。 */
      variant: {
        underline: [
          "-mb-px border-e-neutral-border px-4 py-2.5",
          "data-selected:not-data-disabled:border-b-neutral-bg",
          "data-selected:not-data-disabled:before:-inset-x-px data-selected:not-data-disabled:before:-top-px data-selected:not-data-disabled:before:h-0.5",
          "data-[orientation=vertical]:mb-0 data-[orientation=vertical]:-me-px data-[orientation=vertical]:justify-start " +
            "data-[orientation=vertical]:border-e-transparent data-[orientation=vertical]:border-b-neutral-border",
          "data-[orientation=vertical]:data-selected:not-data-disabled:border-e-neutral-bg " +
            "data-[orientation=vertical]:data-selected:not-data-disabled:border-b-neutral-border",
          "data-[orientation=vertical]:data-selected:not-data-disabled:before:inset-x-auto " +
            "data-[orientation=vertical]:data-selected:not-data-disabled:before:-inset-y-px " +
            "data-[orientation=vertical]:data-selected:not-data-disabled:before:-start-px " +
            "data-[orientation=vertical]:data-selected:not-data-disabled:before:h-auto " +
            "data-[orientation=vertical]:data-selected:not-data-disabled:before:w-0.5",
        ],
        pill: [
          "min-h-8 overflow-hidden rounded-xs px-3.5 py-1.5",
          "data-selected:not-data-disabled:border-neutral-border",
          "data-selected:not-data-disabled:before:inset-x-0 data-selected:not-data-disabled:before:top-0 data-selected:not-data-disabled:before:h-0.5",
          "data-[orientation=vertical]:data-selected:not-data-disabled:before:inset-x-auto " +
            "data-[orientation=vertical]:data-selected:not-data-disabled:before:inset-y-0 " +
            "data-[orientation=vertical]:data-selected:not-data-disabled:before:start-0 " +
            "data-[orientation=vertical]:data-selected:not-data-disabled:before:h-auto " +
            "data-[orientation=vertical]:data-selected:not-data-disabled:before:w-0.5",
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
