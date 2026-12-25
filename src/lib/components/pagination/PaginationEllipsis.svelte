<!--
@component
`PaginationEllipsis` — ページ番号・前後移動・省略記号を備えたページネーション。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/pagination
- Docs: https://mkx419.github.io/rize-ui/components/pagination/
-->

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
