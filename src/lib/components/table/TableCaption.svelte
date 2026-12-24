<!--
@component
`TableCaption` — 横スクロールラッパーと明確な罫線を備えたデータテーブル。

- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-table--default
-->

<script module lang="ts">
  const BASE_CLASS = "p-3 text-caption text-neutral-fg-muted";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";


  interface Props extends HTMLAttributes<HTMLElement> {
    children?: Snippet;
  }

  let { class: className, children, ...rest }: Props = $props();
</script>

<caption
  data-slot="table-caption"
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {@render children?.()}
</caption>
