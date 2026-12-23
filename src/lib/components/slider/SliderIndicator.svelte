<script module lang="ts">
  const BASE_CLASS = "absolute h-full rounded-full bg-primary-solid data-[orientation=vertical]:h-auto data-[orientation=vertical]:w-full";
</script>

<script lang="ts">
  import { SliderIndicator as UiSliderIndicator } from "@ui-sdk/svelte/slider";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiSliderIndicator> = $props();
</script>

<UiSliderIndicator class={cn(BASE_CLASS, className)} {...rest} />
