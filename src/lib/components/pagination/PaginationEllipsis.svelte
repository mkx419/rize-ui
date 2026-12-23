<script module lang="ts">
  const BASE_CLASS = "inline-flex size-10 items-center justify-center text-ui text-neutral-fg-muted";
</script>

<script lang="ts">
  import { PaginationEllipsis as UiPaginationEllipsis } from "@ui-sdk/svelte/pagination";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiPaginationEllipsis> = $props();
</script>

<UiPaginationEllipsis class={cn(BASE_CLASS, className)} {...rest} />
