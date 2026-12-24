<!--
@component
`DrawerFooter` — 画面の上下左右から引き出すフラットなサイドシート／ドロワー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/drawer
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-drawer--right
-->

<script module lang="ts">
  const BASE_CLASS = "mt-auto flex flex-wrap items-center justify-end gap-2 pt-2";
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

<div data-slot="drawer-footer" class={cn(BASE_CLASS, className)} {...rest}>
  {@render children?.()}
</div>
