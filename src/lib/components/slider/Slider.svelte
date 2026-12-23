<script module lang="ts">
  const BASE_CLASS = "flex w-full flex-col gap-2 select-none data-[orientation=vertical]:h-40 data-[orientation=vertical]:w-auto data-[orientation=vertical]:items-center data-disabled:opacity-50";
</script>

<script lang="ts">
  import { Slider as UiSlider } from "@ui-sdk/svelte/slider";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    value = $bindable(),
    locale = "ja-JP",
    class: className,
    ...rest
  }: Props<typeof UiSlider> = $props();
</script>

<UiSlider bind:value {locale} class={cn(BASE_CLASS, className)} {...rest} />
