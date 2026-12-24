<!--
@component
`CarouselPrevious` — スワイプ・ボタン・インジケータに対応するカルーセル。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/carousel
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-carousel--default
-->

<script module lang="ts">
  import { DISABLED_INTERACTIVE } from "#lib/internal/styles.js";

  const BASE_CLASS = `inline-flex size-9 cursor-pointer items-center justify-center rounded-xs border border-neutral-border-strong bg-neutral-bg-elevated text-neutral-fg transition-colors hover:bg-neutral-bg-subtle ${DISABLED_INTERACTIVE}`;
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
