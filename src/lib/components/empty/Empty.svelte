<!--
@component
`Empty` — データ未登録・検索結果 0 件を示すエンプティステート。

- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-empty--default
-->

<script module lang="ts">
  const BASE_CLASS = "flex flex-col items-center justify-center gap-3 rounded-sm border border-dashed border-neutral-border-strong bg-neutral-bg-subtle/40 px-6 py-12 text-center";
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

<div data-slot="empty" class={cn(BASE_CLASS, className)} {...rest}>
  {@render children?.()}
</div>
