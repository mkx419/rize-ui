<!--
@component
`CarouselPrevious` — スワイプ・ボタン・インジケータに対応するカルーセル。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/carousel
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-carousel--default
-->

<script module lang="ts">
  const BASE_CLASS = "inline-flex size-9 cursor-pointer items-center justify-center rounded-xs border border-neutral-border-strong bg-neutral-bg-elevated text-neutral-fg transition-colors hover:bg-neutral-bg-subtle data-disabled:pointer-events-none data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:font-normal data-disabled:text-neutral-fg-disabled";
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
