<!--
@component
`EmptyTitle` — データ未登録・検索結果 0 件を示すエンプティステート。

- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-empty--default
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

<h3 data-slot="empty-title" class={cn(BASE_CLASS, className)} {...rest}>
  {@render children?.()}
</h3>
