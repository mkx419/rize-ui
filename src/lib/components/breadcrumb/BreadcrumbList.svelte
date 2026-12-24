<!--
@component
`BreadcrumbList` — 現在位置の階層を示すパンくずリスト。

- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-breadcrumb--default
-->

<script module lang="ts">
  const BASE_CLASS = "flex flex-wrap items-center gap-1.5 text-ui text-neutral-fg-muted";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLOlAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";


  interface Props extends HTMLOlAttributes {
    children?: Snippet;
  }

  let { class: className, children, ...rest }: Props = $props();
</script>

<ol
  data-slot="breadcrumb-list"
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {@render children?.()}
</ol>
