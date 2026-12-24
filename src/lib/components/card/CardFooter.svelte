<!--
@component
`CardFooter` — ヘッダー・本文・フッターを構造化するフラットカード。

- Storybook: https://mkx419.github.io/rize-ui/?path=/story/layout-card--flat
-->

<script module lang="ts">
  const BASE_CLASS = "flex items-center justify-end gap-2 border-t border-neutral-border px-5 py-3.5";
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

<div data-slot="card-footer" class={cn(BASE_CLASS, className)} {...rest}>
  {@render children?.()}
</div>
