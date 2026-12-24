<!--
@component
`CarouselContent` — スワイプ・ボタン・インジケータに対応するカルーセル。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/carousel
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-carousel--default
-->

<script module lang="ts">
  const BASE_CLASS = "flex data-[orientation=vertical]:flex-col";
</script>

<script lang="ts">
  import { CarouselContent as UiCarouselContent } from "@ui-sdk/svelte/carousel";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiCarouselContent> = $props();
</script>

<UiCarouselContent class={cn(BASE_CLASS, className)} {...rest} />
