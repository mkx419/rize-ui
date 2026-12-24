<!--
@component
`PaginationLink` — ページ番号・前後移動・省略記号を備えたページネーション。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/pagination
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-pagination--default
-->

<script module lang="ts">
  import { DISABLED_INTERACTIVE } from "#lib/internal/styles.js";

  const BASE_CLASS =
    "inline-flex size-10 cursor-pointer select-none items-center justify-center rounded-xs border border-neutral-border bg-neutral-bg " +
    "text-ui font-normal text-neutral-fg transition-colors " +
    "hover:border-primary-border hover:bg-primary-bg hover:text-primary-fg " +
    "data-current:not-data-disabled:border-primary-solid data-current:not-data-disabled:bg-primary-solid " +
    "data-current:not-data-disabled:font-bold data-current:not-data-disabled:text-primary-on-solid " +
    DISABLED_INTERACTIVE;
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
