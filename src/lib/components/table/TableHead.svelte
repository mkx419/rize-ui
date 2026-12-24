<!--
@component
`TableHead` — 横スクロールラッパーと明確な罫線を備えたデータテーブル。

- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-table--default
-->

<script module lang="ts">
  const BASE_CLASS = "px-4 py-3 text-start font-bold text-neutral-fg whitespace-nowrap";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLThAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";


  interface Props extends HTMLThAttributes {
    children?: Snippet;
  }

  let { class: className, children, ...rest }: Props = $props();
</script>

<th data-slot="table-head" class={cn(BASE_CLASS, className)} {...rest}>
  {@render children?.()}
</th>
