<script module lang="ts">
  const BASE_CLASS = "flex justify-center";
</script>

<script lang="ts">
  import { Pagination as UiPagination } from "@ui-sdk/svelte/pagination";

  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";


  let {
    page = $bindable(),
    class: className,
    ...rest
  }: Props<typeof UiPagination> = $props();
</script>

<UiPagination bind:page class={cn(BASE_CLASS, className)} {...rest} />
