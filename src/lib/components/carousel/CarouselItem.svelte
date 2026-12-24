<!--
@component
`CarouselItem` — スワイプ・ボタン・インジケータに対応するカルーセル。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/carousel
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-carousel--default
-->

<script module lang="ts">
  const BASE_CLASS = "min-w-0 shrink-0 grow-0 basis-full";
</script>

<script lang="ts">
  import { CarouselItem as UiCarouselItem } from "@ui-sdk/svelte/carousel";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiCarouselItem> = $props();
</script>

<UiCarouselItem class={cn(BASE_CLASS, className)} {...rest} />
