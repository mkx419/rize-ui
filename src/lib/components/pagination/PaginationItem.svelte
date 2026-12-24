<!--
@component
`PaginationItem` — ページ番号・前後移動・省略記号を備えたページネーション。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/pagination
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-pagination--default
-->

<script lang="ts">
  import { PaginationItem as UiPaginationItem } from "@ui-sdk/svelte/pagination";

  import type { Props } from "#lib/types.js";

  let { ...rest }: Props<typeof UiPaginationItem> = $props();
</script>

<UiPaginationItem {...rest} />
