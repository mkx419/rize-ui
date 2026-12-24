<!--
@component
`DrawerClose` — 画面の上下左右から引き出すフラットなサイドシート／ドロワー。

- UI SDK: https://ui-sdk.dev/docs/svelte/components/drawer
- Storybook: https://mkx419.github.io/rize-ui/?path=/story/overlays-drawer--right
-->

<script lang="ts">
  import { DrawerClose as UiDrawerClose } from "@ui-sdk/svelte/drawer";

  import { buttonVariants } from "#lib/components/button/variants.js";
  import type { Props } from "#lib/types.js";
  import { cn } from "#lib/utils.js";

  let {
    variant = "outline",
    color,
    size,
    class: className,
    render,
    ...rest
  }: Props<typeof UiDrawerClose, typeof buttonVariants> = $props();
</script>

<UiDrawerClose
  {render}
  class={render ? className : cn(buttonVariants({ variant, color, size }), className)}
  {...rest}
/>
