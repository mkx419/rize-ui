<!--
@component
`EmptyDescription` — データ未登録・検索結果 0 件を示すエンプティステート。

- Storybook: https://mkx419.github.io/rize-ui/?path=/story/data-display-empty--default
-->

<script module lang="ts">
  const BASE_CLASS = "max-w-md text-ui text-neutral-fg-muted";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";


  interface Props extends HTMLAttributes<HTMLParagraphElement> {
    children?: Snippet;
  }

  let { class: className, children, ...rest }: Props = $props();
</script>

<p
  data-slot="empty-description"
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {@render children?.()}
</p>
