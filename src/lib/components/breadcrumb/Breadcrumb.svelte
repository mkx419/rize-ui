<!--
@component
`Breadcrumb` — 現在位置の階層を示すパンくずリスト。

- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-breadcrumb--default
-->

<script module lang="ts">
  const BASE_CLASS = "block";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";


  interface Props extends HTMLAttributes<HTMLElement> {
    children?: Snippet;
  }

  let {
    "aria-label": ariaLabel = "現在位置",
    class: className,
    children,
    ...rest
  }: Props = $props();
</script>

<nav
  data-slot="breadcrumb"
  aria-label={ariaLabel}
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {@render children?.()}
</nav>
