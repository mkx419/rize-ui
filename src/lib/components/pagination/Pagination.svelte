<!--
@component
`Pagination` — ページ番号・前後移動・省略記号を備えたページネーション。

- Category: Navigation
- UI SDK: https://ui-sdk.dev/docs/svelte/components/pagination
- Docs: https://mkx419.github.io/rize-ui/components/pagination/
-->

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
