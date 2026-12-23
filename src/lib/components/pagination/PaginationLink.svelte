<script module lang="ts">
  const BASE_CLASS = "inline-flex size-10 cursor-pointer select-none items-center justify-center rounded-full border border-neutral-border bg-neutral-bg text-ui font-normal text-neutral-fg transition-colors hover:border-primary-border hover:bg-primary-bg hover:text-primary-fg data-current:border-primary-solid data-current:bg-primary-solid data-current:font-bold data-current:text-primary-on-solid data-disabled:pointer-events-none data-disabled:opacity-50";
</script>

<script lang="ts">
  import { PaginationLink as UiPaginationLink } from "@ui-sdk/svelte/pagination";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    class: className,
    ...rest
  }: Props<typeof UiPaginationLink> = $props();
</script>

<UiPaginationLink class={cn(BASE_CLASS, className)} {...rest} />
