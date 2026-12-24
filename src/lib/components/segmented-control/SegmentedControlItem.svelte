<!--
@component
`SegmentedControlItem` — 排他的な少数選択肢を切り替えるセグメントコントロール。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/segmented-control
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/actions-segmentedcontrol--horizontal
-->

<script module lang="ts">
  const BASE_CLASS = "inline-flex min-h-8 cursor-pointer select-none items-center justify-center gap-1.5 rounded-xs border border-transparent px-3 py-1 text-ui font-medium text-neutral-fg-muted transition-colors hover:text-neutral-fg data-checked:text-neutral-fg data-disabled:pointer-events-none data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:font-normal data-disabled:text-neutral-fg-disabled";
</script>

<script lang="ts">
  import { SegmentedControlItem as UiSegmentedControlItem } from "@ui-sdk/svelte/segmented-control";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiSegmentedControlItem> =
    $props();
</script>

<UiSegmentedControlItem
  class={cn(BASE_CLASS, className)}
  {...rest}
/>
