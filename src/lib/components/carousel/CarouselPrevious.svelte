<!--
@component
`CarouselPrevious` — スワイプ・ボタン・インジケータに対応するカルーセル。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/carousel
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-carousel--default
-->

<script module lang="ts">
  import { CAROUSEL_NAV_BTN } from "./styles.js";

  const BASE_CLASS = CAROUSEL_NAV_BTN;
</script>

<script lang="ts">
  import ChevronLeft from "@lucide/svelte/icons/chevron-left";
  import { CarouselPrevious as UiCarouselPrevious } from "@ui-sdk/svelte/carousel";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiCarouselPrevious> = $props();
</script>

<UiCarouselPrevious aria-label="前のスライド" class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    {#if userChildren}
      {@render userChildren(state)}
    {:else}
      <ChevronLeft aria-hidden="true" class="size-4 rtl:rotate-180" />
    {/if}
  {/snippet}
</UiCarouselPrevious>
