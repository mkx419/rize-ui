<!--
@component
`CollapsibleTrigger` — 単一セクションを開閉するコラプシブルパネル。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/collapsible
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/layout-collapsible--default
-->

<script module lang="ts">
  import { DISABLED_INTERACTIVE } from "#lib/internal/styles.js";

  const BASE_CLASS =
    "inline-flex cursor-pointer items-center gap-2 rounded-xs border border-transparent px-2 py-1.5 " +
    "text-ui font-bold text-primary-fg transition-colors " +
    "hover:text-primary-solid-hover " +
    DISABLED_INTERACTIVE;
</script>

<script lang="ts">
  import ChevronDown from "@lucide/svelte/icons/chevron-down";
  import { CollapsibleTrigger as UiCollapsibleTrigger } from "@ui-sdk/svelte/collapsible";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiCollapsibleTrigger> = $props();
</script>

<UiCollapsibleTrigger class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    <ChevronDown
      aria-hidden="true"
      class="size-4 shrink-0 transition-transform duration-200 in-data-open:rotate-180 motion-reduce:transition-none"
    />
    <span>{@render userChildren?.(state)}</span>
  {/snippet}
</UiCollapsibleTrigger>
