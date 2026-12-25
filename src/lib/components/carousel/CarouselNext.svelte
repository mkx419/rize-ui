<!--
@component
`CarouselNext` — スワイプ・ボタン・インジケータに対応するカルーセル。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/carousel
- Docs: https://mkx419.github.io/rize-ui/components/carousel/
-->

<script module lang="ts">
  import { CAROUSEL_NAV_BTN } from "./styles.js";

  const BASE_CLASS = CAROUSEL_NAV_BTN;
</script>

<script lang="ts">
  import ChevronRight from "@lucide/svelte/icons/chevron-right";
  import { CarouselNext as UiCarouselNext } from "@ui-sdk/svelte/carousel";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiCarouselNext> = $props();
</script>

<UiCarouselNext aria-label="次のスライド" class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    {#if userChildren}
      {@render userChildren(state)}
    {:else}
      <ChevronRight aria-hidden="true" class="size-4 rtl:rotate-180" />
    {/if}
  {/snippet}
</UiCarouselNext>
