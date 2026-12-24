<!--
@component
`BreadcrumbPage` — 現在位置の階層を示すパンくずリスト。

- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-breadcrumb--default
-->

<script module lang="ts">
  const BASE_CLASS = "font-bold text-neutral-fg";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";


  interface Props extends HTMLAttributes<HTMLSpanElement> {
    children?: Snippet;
  }

  let { class: className, children, ...rest }: Props = $props();
</script>

<span
  data-slot="breadcrumb-page"
  aria-current="page"
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {@render children?.()}
</span>
