<!--
@component
`TableFooter` — 横スクロールラッパーと明確な罫線を備えたデータテーブル。

- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-table--default
-->

<script module lang="ts">
  const BASE_CLASS = "border-t border-neutral-border-strong bg-neutral-bg-subtle font-bold";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";


  interface Props extends HTMLAttributes<HTMLTableSectionElement> {
    children?: Snippet;
  }

  let { class: className, children, ...rest }: Props = $props();
</script>

<tfoot
  data-slot="table-footer"
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {@render children?.()}
</tfoot>
