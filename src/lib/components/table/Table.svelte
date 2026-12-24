<!--
@component
`Table` — 横スクロールラッパーと明確な罫線を備えたデータテーブル。

- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-table--default
-->

<script module lang="ts">
  const BASE_CLASS = "w-full caption-bottom border-collapse text-start text-ui text-neutral-fg";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLTableAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";


  interface Props extends HTMLTableAttributes {
    children?: Snippet;
  }

  let { class: className, children, ...rest }: Props = $props();
</script>

<div
  data-slot="table-container"
  class="w-full overflow-x-auto rounded-sm border border-neutral-border"
>
  <table data-slot="table" class={cn(BASE_CLASS, className)} {...rest}>
    {@render children?.()}
  </table>
</div>
