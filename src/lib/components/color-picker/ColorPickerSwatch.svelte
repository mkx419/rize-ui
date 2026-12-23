<script module lang="ts">
  const BASE_CLASS = "size-9 shrink-0 rounded-md border border-neutral-border-strong";
</script>

<script lang="ts">
  import { ColorPickerSwatch as UiColorPickerSwatch } from "@ui-sdk/svelte/color-picker";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiColorPickerSwatch> = $props();
</script>

<UiColorPickerSwatch
  style="background: var(--color-picker-color)"
  class={cn(BASE_CLASS, className)}
  {...rest}
/>
