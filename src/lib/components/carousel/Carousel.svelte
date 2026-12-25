<!--
@component
`Carousel` — スワイプ・ボタン・インジケータに対応するカルーセル。

- Category: Navigation
- UI SDK: https://ui-sdk.dev/docs/svelte/components/carousel
- Docs: https://mkx419.github.io/rize-ui/components/carousel/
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
