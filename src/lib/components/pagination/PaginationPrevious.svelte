<!--
@component
`PaginationPrevious` — ページ番号・前後移動・省略記号を備えたページネーション。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/pagination
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-pagination--default
-->

<script module lang="ts">
  const BASE_CLASS = "inline-flex min-h-10 cursor-pointer select-none items-center justify-center gap-1 rounded-xs border border-neutral-border-strong bg-neutral-bg px-3 text-ui font-bold text-neutral-fg transition-colors hover:border-primary-border hover:bg-primary-bg hover:text-primary-fg data-disabled:cursor-not-allowed data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:font-normal data-disabled:text-neutral-fg-disabled data-disabled:hover:border-neutral-fg-disabled data-disabled:hover:bg-neutral-bg-subtle data-disabled:hover:text-neutral-fg-disabled";
</script>

<script lang="ts">
  import ChevronLeft from "@lucide/svelte/icons/chevron-left";
  import { PaginationPrevious as UiPaginationPrevious } from "@ui-sdk/svelte/pagination";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiPaginationPrevious> = $props();
</script>

<UiPaginationPrevious class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    {#if userChildren}
      {@render userChildren(state)}
    {:else}
      <ChevronLeft aria-hidden="true" class="size-4 rtl:rotate-180" />
      <span>前へ</span>
    {/if}
  {/snippet}
</UiPaginationPrevious>
