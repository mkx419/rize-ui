<!--
@component
`TreeItemLabel` — 階層構造をキーボード操作で展開・選択できるツリービュー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/tree
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-tree--file-explorer
-->

<script module lang="ts">
  const BASE_CLASS = "flex min-h-8 cursor-pointer select-none items-center gap-1.5 rounded-xs border border-transparent px-2 py-1 text-ui text-neutral-fg transition-colors hover:bg-neutral-bg-subtle data-selected:bg-primary-bg data-selected:font-medium data-selected:text-primary-fg data-disabled:pointer-events-none data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:font-normal data-disabled:text-neutral-fg-disabled";
</script>

<script lang="ts">
  import ChevronRight from "@lucide/svelte/icons/chevron-right";
  import {
    TreeItemIndicator as UiTreeItemIndicator,
    TreeItemLabel as UiTreeItemLabel,
  } from "@ui-sdk/svelte/tree";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiTreeItemLabel> = $props();
</script>

<UiTreeItemLabel class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    <UiTreeItemIndicator
      class="inline-flex size-4 shrink-0 items-center justify-center text-neutral-fg-muted transition-transform duration-150 data-expanded:rotate-90 motion-reduce:transition-none"
    >
      {#if state.branch}
        <ChevronRight aria-hidden="true" class="size-3.5 rtl:rotate-180" />
      {/if}
    </UiTreeItemIndicator>
    <span class="min-w-0 flex-1 truncate">{@render userChildren?.(state)}</span>
  {/snippet}
</UiTreeItemLabel>
