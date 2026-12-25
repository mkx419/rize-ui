<!--
@component
`BreadcrumbItem` — 現在位置の階層を示すパンくずリスト。

- Docs: https://mkx419.github.io/rize-ui/components/breadcrumb/
-->

<script module lang="ts">
  const BASE_CLASS = "inline-flex items-center gap-1.5";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLLiAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";


  interface Props extends HTMLLiAttributes {
    children?: Snippet;
  }

  let { class: className, children, ...rest }: Props = $props();
</script>

<li
  data-slot="breadcrumb-item"
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {@render children?.()}
</li>
