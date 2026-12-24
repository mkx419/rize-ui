<!--
@component
`CardHeader` — ヘッダー・本文・フッターを構造化するフラットカード。

- Storybook: https://mkx419.github.io/rize-ui/?path=/story/layout-card--flat
-->

<script module lang="ts">
  const BASE_CLASS = "flex flex-col gap-1 p-5 pb-0";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";


  interface Props extends HTMLAttributes<HTMLDivElement> {
    children?: Snippet;
  }

  let { class: className, children, ...rest }: Props = $props();
</script>

<div data-slot="card-header" class={cn(BASE_CLASS, className)} {...rest}>
  {@render children?.()}
</div>
