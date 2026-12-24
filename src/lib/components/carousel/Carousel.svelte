<!--
@component
`Carousel` — スワイプ・ボタン・インジケータに対応するカルーセル。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/carousel
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-carousel--default
-->

<script module lang="ts">
  const BASE_CLASS = "relative flex flex-col gap-3";
</script>

<script lang="ts">
  import { Carousel as UiCarousel } from "@ui-sdk/svelte/carousel";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    page = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiCarousel> = $props();
</script>

<UiCarousel bind:page class={cn(BASE_CLASS, className)} {...rest} />
