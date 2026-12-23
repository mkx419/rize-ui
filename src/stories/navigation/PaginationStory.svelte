<script lang="ts">
  import {
    Pagination,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationList,
    PaginationNext,
    PaginationPrevious,
  } from "#lib/components/pagination/index.ts";

  interface Props {
    pageCount?: number;
    disabled?: boolean;
  }

  let { pageCount = 10, disabled = false }: Props = $props();
  let page = $state(1);
</script>

<div class="flex flex-col items-center gap-3">
  <Pagination aria-label="ページネーション" bind:page {pageCount} {disabled}>
    <PaginationList>
      {#snippet children(state)}
        <PaginationItem>
          <PaginationPrevious />
        </PaginationItem>
        {#each state.items as item (item)}
          <PaginationItem>
            {#if typeof item === "number"}
              <PaginationLink page={item} />
            {:else}
              <PaginationEllipsis />
            {/if}
          </PaginationItem>
        {/each}
        <PaginationItem>
          <PaginationNext />
        </PaginationItem>
      {/snippet}
    </PaginationList>
  </Pagination>
  <p class="text-caption text-neutral-fg-muted">現在のページ: {page} / {pageCount}</p>
</div>
