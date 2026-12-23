<script module lang="ts">
  const BASE_CLASS = "size-6 cursor-pointer rounded-md border border-neutral-border-strong transition-transform hover:scale-110 data-selected:ring-2 data-selected:ring-primary-solid data-selected:ring-offset-1 motion-reduce:transition-none";
</script>

<script lang="ts">
  import { ColorPickerSwatchItem as UiColorPickerSwatchItem } from "@ui-sdk/svelte/color-picker";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiColorPickerSwatchItem> = $props();
</script>

<UiColorPickerSwatchItem
  style="background: var(--color-picker-color)"
  class={cn(BASE_CLASS, className)}
  {...rest}
/>
