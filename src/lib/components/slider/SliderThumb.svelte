<script module lang="ts">
  const BASE_CLASS = "absolute block size-5 rounded-full border-2 border-primary-solid bg-neutral-bg shadow-xs transition-transform hover:scale-110 data-dragging:scale-110 data-dragging:border-primary-solid-active has-[:focus-visible]:outline-[2.5px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus-ring has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-neutral-bg data-disabled:pointer-events-none";
</script>

<script lang="ts">
  import { SliderThumb as UiSliderThumb } from "@ui-sdk/svelte/slider";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiSliderThumb> = $props();
</script>

<UiSliderThumb class={cn(BASE_CLASS, className)} {...rest} />
