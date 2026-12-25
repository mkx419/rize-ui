<!--
@component
`CarouselViewport` — スワイプ・ボタン・インジケータに対応するカルーセル。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/carousel
- Docs: https://mkx419.github.io/rize-ui/components/carousel/
-->

<script module lang="ts">
  const BASE_CLASS =
    "rounded-sm [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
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
