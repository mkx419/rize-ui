<!--
@component
`BreadcrumbSeparator` — 現在位置の階層を示すパンくずリスト。

- Storybook: https://mkx419.github.io/rize-ui/?path=/story/navigation-breadcrumb--default
-->

<script module lang="ts">
  const BASE_CLASS = "inline-flex items-center text-neutral-fg-muted";
</script>

<script lang="ts">
  import ChevronRight from "@lucide/svelte/icons/chevron-right";
  import type { Snippet } from "svelte";
  import type { HTMLLiAttributes } from "svelte/elements";

  import { cn } from "#lib/utils.js";


  interface Props extends HTMLLiAttributes {
    children?: Snippet;
  }

  let { class: className, children, ...rest }: Props = $props();
</script>

<li
  data-slot="breadcrumb-separator"
  role="presentation"
  aria-hidden="true"
  class={cn(BASE_CLASS, className)}
  {...rest}
>
  {#if children}
    {@render children()}
  {:else}
    <ChevronRight class="size-3.5 rtl:rotate-180" />
  {/if}
</li>
