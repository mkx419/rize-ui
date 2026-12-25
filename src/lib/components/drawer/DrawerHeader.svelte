<!--
@component
`DrawerHeader` — 画面の上下左右から引き出すフラットなサイドシート／ドロワー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/drawer
- Docs: https://mkx419.github.io/rize-ui/components/drawer/
-->

<script module lang="ts">
  import { MODAL_HEADER } from "#lib/internal/styles.js";

  const BASE_CLASS = MODAL_HEADER;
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

<div data-slot="drawer-header" class={cn(BASE_CLASS, className)} {...rest}>
  {@render children?.()}
</div>
