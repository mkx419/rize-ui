<script module lang="ts">
  const BASE_CLASS =
    "rounded-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
</script>

<script lang="ts">
  import { CarouselViewport as UiCarouselViewport } from "@ui-sdk/svelte/carousel";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiCarouselViewport> = $props();
</script>

<UiCarouselViewport class={cn(BASE_CLASS, className)} {...rest} />
