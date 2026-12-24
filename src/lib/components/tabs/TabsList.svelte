<!--
@component
`TabsList` — 関連パネルを切り替えるタブコンポーネント。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/tabs
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-tabs--underline
-->

<script module lang="ts">
  import { tv } from "#lib/utils.js";

  const tabsList = /* @__PURE__ */ tv({
    base: "relative isolate inline-flex items-center bg-neutral-bg-subtle [background-image:var(--pattern-hatch-soft)] data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
    variants: {
      variant: {
        underline:
          "w-full gap-0 border-b border-neutral-border data-[orientation=vertical]:w-auto data-[orientation=vertical]:border-e data-[orientation=vertical]:border-b-0",
        pill: "gap-1 rounded-sm border border-neutral-border p-1",
      },
    },
    defaultVariants: {
      variant: "underline",
    },
  });
</script>

<script lang="ts">
  import { TabsList as UiTabsList } from "@ui-sdk/svelte/tabs";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";
  import { setTabsVariant, type TabsVariant } from "./context.js";

  let {
    variant = "underline",
    class: className,
    ...rest
  }: Props<typeof UiTabsList, typeof tabsList> = $props();

  setTabsVariant(() => variant as TabsVariant);
</script>

<UiTabsList class={cn(tabsList({ variant }), className)} {...rest} />
