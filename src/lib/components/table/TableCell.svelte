<!--
@component
`TableCell` — 横スクロールラッパーと明確な罫線を備えたデータテーブル。

- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-table--default
-->

<script module lang="ts">
  const BASE_CLASS = "px-4 py-3 align-middle text-neutral-fg";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLTdAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";


  interface Props extends HTMLTdAttributes {
    children?: Snippet;
  }

  let { class: className, children, ...rest }: Props = $props();
</script>

<td data-slot="table-cell" class={cn(BASE_CLASS, className)} {...rest}>
  {@render children?.()}
</td>
