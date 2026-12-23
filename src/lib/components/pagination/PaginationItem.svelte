<script lang="ts">
  import { PaginationItem as UiPaginationItem } from "@ui-sdk/svelte/pagination";

  import type { Props } from "#lib/types.js";

  let { ...rest }: Props<typeof UiPaginationItem> = $props();
</script>

<UiPaginationItem {...rest} />
