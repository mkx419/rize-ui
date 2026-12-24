<!--
@component
`BreadcrumbLink` — 現在位置の階層を示すパンくずリスト。

- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-breadcrumb--default
-->

<script module lang="ts">
  const BASE_CLASS = "rounded-xs text-primary-fg underline underline-offset-4 transition-colors hover:text-primary-solid-hover";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAnchorAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";


  interface Props extends HTMLAnchorAttributes {
    children?: Snippet;
  }

  let { class: className, children, ...rest }: Props = $props();
</script>

<a
  data-slot="breadcrumb-link"
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {@render children?.()}
</a>
