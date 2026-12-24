<!--
@component
`CardTitle` — ヘッダー・本文・フッターを構造化するフラットカード。

- Storybook: https://mkx419.github.io/rize-ui/?path=/story/layout-card--flat
-->

<script module lang="ts">
  const BASE_CLASS = "text-subhead font-bold text-neutral-fg";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";


  interface Props extends HTMLAttributes<HTMLHeadingElement> {
    children?: Snippet;
  }

  let { class: className, children, ...rest }: Props = $props();
</script>

<h3 data-slot="card-title" class={cn(BASE_CLASS, className)} {...rest}>
  {@render children?.()}
</h3>
