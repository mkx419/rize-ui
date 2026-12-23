<script module lang="ts">
  const BASE_CLASS = "inline-flex min-h-8 cursor-pointer select-none items-center justify-center gap-1.5 rounded-md px-3 py-1 text-ui font-medium text-neutral-fg-muted transition-colors hover:text-neutral-fg data-checked:text-neutral-fg data-disabled:pointer-events-none data-disabled:opacity-50";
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
