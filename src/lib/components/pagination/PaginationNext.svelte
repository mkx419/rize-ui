<!--
@component
`PaginationNext` — ページ番号・前後移動・省略記号を備えたページネーション。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/pagination
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-pagination--default
-->

<script module lang="ts">
  import { PAGINATION_NAV_BTN } from "./styles.js";

  const BASE_CLASS = PAGINATION_NAV_BTN;
</script>

<script lang="ts">
  import ChevronRight from "@lucide/svelte/icons/chevron-right";
  import { PaginationNext as UiPaginationNext } from "@ui-sdk/svelte/pagination";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    children: userChildren,
    ...rest
  }: Props<typeof UiPaginationNext> = $props();
</script>

<UiPaginationNext class={cn(BASE_CLASS, className)} {...rest}>
  {#snippet children(state)}
    {#if userChildren}
      {@render userChildren(state)}
    {:else}
      <span>次へ</span>
      <ChevronRight aria-hidden="true" class="size-4 rtl:rotate-180" />
    {/if}
  {/snippet}
</UiPaginationNext>
