<script module lang="ts">
  const BASE_CLASS = "relative h-1.5 w-full rounded-full bg-neutral-bg-subtle-hover data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5";
</script>

<script lang="ts">
  import { SliderTrack as UiSliderTrack } from "@ui-sdk/svelte/slider";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiSliderTrack> = $props();
</script>

<UiSliderTrack class={cn(BASE_CLASS, className)} {...rest} />
