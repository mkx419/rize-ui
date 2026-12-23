<script module lang="ts">
  const BASE_CLASS = "flex flex-wrap items-center gap-1.5";
</script>

<script lang="ts">
  import { PaginationList as UiPaginationList } from "@ui-sdk/svelte/pagination";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiPaginationList> = $props();
</script>

<UiPaginationList class={cn(BASE_CLASS, className)} {...rest} />
