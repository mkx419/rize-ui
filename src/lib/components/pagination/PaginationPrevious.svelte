<!--
@component
`PaginationPrevious` — ページ番号・前後移動・省略記号を備えたページネーション。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/pagination
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-pagination--default
-->

<script module lang="ts">
  import { PAGINATION_NAV_BTN } from "./styles.js";

  const BASE_CLASS = PAGINATION_NAV_BTN;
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
