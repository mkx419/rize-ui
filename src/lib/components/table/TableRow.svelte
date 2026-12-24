<!--
@component
`TableRow` — 横スクロールラッパーと明確な罫線を備えたデータテーブル。

- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-table--default
-->

<script module lang="ts">
  const BASE_CLASS = "border-b border-neutral-border transition-colors hover:bg-neutral-bg-subtle/60 data-selected:bg-primary-bg";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";


  interface Props extends HTMLAttributes<HTMLTableRowElement> {
    children?: Snippet;
  }

  let { class: className, children, ...rest }: Props = $props();
</script>

<tr data-slot="table-row" class={cn(BASE_CLASS, className)} {...rest}>
  {@render children?.()}
</tr>
