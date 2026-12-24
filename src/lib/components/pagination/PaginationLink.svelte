<!--
@component
`PaginationLink` — ページ番号・前後移動・省略記号を備えたページネーション。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/pagination
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-pagination--default
-->

<script module lang="ts">
  const BASE_CLASS = "inline-flex size-10 cursor-pointer select-none items-center justify-center rounded-xs border border-neutral-border bg-neutral-bg text-ui font-normal text-neutral-fg transition-colors hover:border-primary-border hover:bg-primary-bg hover:text-primary-fg data-current:border-primary-solid data-current:bg-primary-solid data-current:font-bold data-current:text-primary-on-solid data-disabled:pointer-events-none data-disabled:border-dashed data-disabled:border-neutral-fg-disabled data-disabled:bg-neutral-bg-subtle data-disabled:[background-image:var(--pattern-hatch-soft)] data-disabled:font-normal data-disabled:text-neutral-fg-disabled";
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
